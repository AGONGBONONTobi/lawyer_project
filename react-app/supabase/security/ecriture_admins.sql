-- Écriture du site réservée aux administrateurs du cabinet.
--
-- À exécuter APRÈS agenda.sql, domaines_schema.sql, pages_legales_schema.sql
-- et contenu_site.sql. Idempotent. Indépendant du MFA : contrairement à
-- admin_hardening.sql, ce script peut être appliqué dès la mise en service.
--
-- Avant : tout compte « authenticated » pouvait modifier les domaines, les
-- pages légales et déposer des fichiers dans le bucket public `domaines`.
-- Si l'inscription Supabase restait ouverte, n'importe qui aurait pu créer un
-- compte puis réécrire le site (audit sécurité, constat E1).
-- Après : seuls les comptes listés dans cabinet_security.admins écrivent.
--
-- Rappel : désactiver aussi « Allow new users to sign up » dans
-- Supabase > Authentication > Sign In / Providers.

begin;

create schema if not exists cabinet_security;
create table if not exists cabinet_security.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table cabinet_security.admins enable row level security;
revoke all on cabinet_security.admins from public, anon, authenticated;

create or replace function public.est_admin_cabinet()
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (select 1 from cabinet_security.admins where user_id = (select auth.uid()));
$$;
revoke all on function public.est_admin_cabinet() from public;
grant execute on function public.est_admin_cabinet() to authenticated;

-- Domaines d'expertise
drop policy if exists "domaines_insert_auth" on public.domaines;
drop policy if exists "domaines_update_auth" on public.domaines;
drop policy if exists "domaines_delete_auth" on public.domaines;
drop policy if exists "domaines_insert_admin" on public.domaines;
create policy "domaines_insert_admin" on public.domaines for insert
  to authenticated with check ((select public.est_admin_cabinet()));
drop policy if exists "domaines_update_admin" on public.domaines;
create policy "domaines_update_admin" on public.domaines for update
  to authenticated using ((select public.est_admin_cabinet())) with check ((select public.est_admin_cabinet()));
drop policy if exists "domaines_delete_admin" on public.domaines;
create policy "domaines_delete_admin" on public.domaines for delete
  to authenticated using ((select public.est_admin_cabinet()));

-- Pages légales (modifiables, jamais supprimables)
drop policy if exists "pages_legales_insert_auth" on public.pages_legales;
drop policy if exists "pages_legales_update_auth" on public.pages_legales;
drop policy if exists "pages_legales_insert_admin" on public.pages_legales;
create policy "pages_legales_insert_admin" on public.pages_legales for insert
  to authenticated with check ((select public.est_admin_cabinet()));
drop policy if exists "pages_legales_update_admin" on public.pages_legales;
create policy "pages_legales_update_admin" on public.pages_legales for update
  to authenticated using ((select public.est_admin_cabinet())) with check ((select public.est_admin_cabinet()));

-- Images (bucket public `domaines`, qui reçoit aussi le portrait)
drop policy if exists "domaines_img_write" on storage.objects;
drop policy if exists "domaines_img_update" on storage.objects;
drop policy if exists "domaines_img_delete" on storage.objects;
drop policy if exists "domaines_img_write_admin" on storage.objects;
create policy "domaines_img_write_admin" on storage.objects for insert
  to authenticated with check (bucket_id = 'domaines' and (select public.est_admin_cabinet()));
drop policy if exists "domaines_img_update_admin" on storage.objects;
create policy "domaines_img_update_admin" on storage.objects for update
  to authenticated using (bucket_id = 'domaines' and (select public.est_admin_cabinet()))
  with check (bucket_id = 'domaines' and (select public.est_admin_cabinet()));
drop policy if exists "domaines_img_delete_admin" on storage.objects;
create policy "domaines_img_delete_admin" on storage.objects for delete
  to authenticated using (bucket_id = 'domaines' and (select public.est_admin_cabinet()));

-- Contrôle côté serveur du poids et du format (le navigateur ne suffit pas :
-- un fichier HTML ou SVG déguisé serait sinon accepté). Constat M2.
update storage.buckets
   set file_size_limit = 5242880,
       allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
 where id = 'domaines';

commit;
