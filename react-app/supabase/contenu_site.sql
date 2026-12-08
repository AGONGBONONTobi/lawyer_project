-- Contenu modifiable depuis le back office (Contenu du site).
--
-- À exécuter une fois dans le SQL Editor du projet Supabase, APRÈS agenda.sql
-- (qui crée la liste cabinet_security.admins). Ne contient aucune donnée : le site affiche ses textes
-- d'origine tant que l'avocate n'a rien modifié.
--
-- Une ligne par section (hero, diag, honoraires, cabinet, faq, coordonnees).
-- `donnees` ne contient que les champs modifiés ; le site les nettoie
-- (src/lib/contenuSchema.js) avant affichage, même s'ils viennent de la base.

create table if not exists public.contenu_site (
  section text primary key
    check (section in ('hero', 'diag', 'honoraires', 'cabinet', 'faq', 'coordonnees')),
  donnees jsonb not null default '{}'::jsonb
    -- Taille mesurée sur le texte JSON (pg_column_size mesurerait la version compressée).
    check (jsonb_typeof(donnees) = 'object' and octet_length(donnees::text) < 100000),
  maj_le timestamptz not null default now(),
  maj_par uuid default auth.uid() references auth.users(id) on delete set null
);

comment on table public.contenu_site is
  'Textes du site modifiés par l''avocate depuis /admin/contenu. Lecture publique, écriture authentifiée.';

alter table public.contenu_site enable row level security;

-- Lecture publique : ces textes sont affichés à tous les visiteurs.
drop policy if exists "contenu_select_public" on public.contenu_site;
create policy "contenu_select_public"
  on public.contenu_site for select
  using (true);

-- Écriture : réservée aux comptes inscrits dans cabinet_security.admins.
-- Être simplement connecté ne suffit pas : si l'inscription Supabase était
-- laissée ouverte, un inconnu pourrait sinon créer un compte et réécrire le
-- téléphone ou l'e-mail du cabinet. Le durcissement admin_hardening.sql
-- ajoute ensuite l'exigence de double authentification.
create schema if not exists cabinet_security;
create table if not exists cabinet_security.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.est_admin_cabinet()
returns boolean
language sql stable security definer
set search_path = ''
as $$
  select exists (select 1 from cabinet_security.admins where user_id = (select auth.uid()));
$$;
revoke all on function public.est_admin_cabinet() from public;
grant execute on function public.est_admin_cabinet() to authenticated;

drop policy if exists "contenu_insert_auth" on public.contenu_site;
drop policy if exists "contenu_update_auth" on public.contenu_site;
drop policy if exists "contenu_delete_auth" on public.contenu_site;

drop policy if exists "contenu_insert_admin" on public.contenu_site;
create policy "contenu_insert_admin"
  on public.contenu_site for insert
  to authenticated with check ((select public.est_admin_cabinet()));

drop policy if exists "contenu_update_admin" on public.contenu_site;
create policy "contenu_update_admin"
  on public.contenu_site for update
  to authenticated
  using ((select public.est_admin_cabinet()))
  with check ((select public.est_admin_cabinet()));

drop policy if exists "contenu_delete_admin" on public.contenu_site;
create policy "contenu_delete_admin"
  on public.contenu_site for delete
  to authenticated using ((select public.est_admin_cabinet()));

grant select on public.contenu_site to anon, authenticated;
grant insert, update, delete on public.contenu_site to authenticated;

-- Horodatage et auteur de chaque modification.
create or replace function public.contenu_site_horodater()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.maj_le := now();
  new.maj_par := auth.uid();
  return new;
end;
$$;

drop trigger if exists contenu_site_horodater on public.contenu_site;
create trigger contenu_site_horodater
  before insert or update on public.contenu_site
  for each row execute function public.contenu_site_horodater();
