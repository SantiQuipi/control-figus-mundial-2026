-- Control Figus — esquema Supabase
-- Ejecutá este archivo en: Supabase → SQL → New query → Run

-- Una fila por usuario: mismo formato que el JSON local { "ARG1": 2, "BRA5": 1 }
create table if not exists public.figus_collections (
  user_id uuid primary key references auth.users (id) on delete cascade,
  counts jsonb not null default '{}'::jsonb,
  sheet_view_filter text not null default 'all'
    check (sheet_view_filter in ('all', 'faltantes', 'repetidas')),
  updated_at timestamptz not null default now()
);

comment on table public.figus_collections is 'Colección de figuritas por usuario (Mundial 2026)';
comment on column public.figus_collections.counts is 'Mapa código figurita → cantidad (solo > 0)';

create index if not exists figus_collections_updated_at_idx
  on public.figus_collections (updated_at desc);

-- Mantener updated_at al modificar
create or replace function public.set_figus_collections_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists figus_collections_updated_at on public.figus_collections;
create trigger figus_collections_updated_at
  before update on public.figus_collections
  for each row
  execute function public.set_figus_collections_updated_at();

-- Seguridad: cada usuario solo ve/edita su fila
alter table public.figus_collections enable row level security;

drop policy if exists "figus_select_own" on public.figus_collections;
create policy "figus_select_own"
  on public.figus_collections
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "figus_insert_own" on public.figus_collections;
create policy "figus_insert_own"
  on public.figus_collections
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "figus_update_own" on public.figus_collections;
create policy "figus_update_own"
  on public.figus_collections
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "figus_delete_own" on public.figus_collections;
create policy "figus_delete_own"
  on public.figus_collections
  for delete
  to authenticated
  using (auth.uid() = user_id);
