-- Contenu modifiable depuis le back office (Contenu du site).
--
-- À exécuter une fois dans le SQL Editor du projet Supabase, comme
-- domaines_schema.sql. Ne contient aucune donnée : le site affiche ses textes
-- d'origine tant que l'avocate n'a rien modifié.
--
-- Une ligne par section (hero, diag, honoraires, cabinet, faq, coordonnees).
-- `donnees` ne contient que les champs modifiés ; le site les nettoie
-- (src/lib/contenuSchema.js) avant affichage, même s'ils viennent de la base.

create table if not exists public.contenu_site (
  section text primary key
    check (section in ('hero', 'diag', 'honoraires', 'cabinet', 'faq', 'coordonnees')),
  donnees jsonb not null default '{}'::jsonb
    check (jsonb_typeof(donnees) = 'object' and pg_column_size(donnees) < 200000),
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

-- Écriture : comptes authentifiés (il n'existe pas d'inscription publique).
-- Le durcissement security/admin_hardening.sql restreint ensuite aux seuls
-- administrateurs avec double authentification.
drop policy if exists "contenu_insert_auth" on public.contenu_site;
create policy "contenu_insert_auth"
  on public.contenu_site for insert
  to authenticated with check (true);

drop policy if exists "contenu_update_auth" on public.contenu_site;
create policy "contenu_update_auth"
  on public.contenu_site for update
  to authenticated using (true) with check (true);

drop policy if exists "contenu_delete_auth" on public.contenu_site;
create policy "contenu_delete_auth"
  on public.contenu_site for delete
  to authenticated using (true);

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
