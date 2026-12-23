-- Little Steps: private, per-family JSON records.
-- Run this in Supabase Dashboard -> SQL Editor.
-- Row Level Security ensures each signed-in family can access ONLY its own rows.

create table if not exists public.family_data (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  data_key text not null check (char_length(data_key) between 1 and 80),
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint family_data_user_key_unique unique (user_id, data_key)
);

alter table public.family_data enable row level security;

-- Remove broad defaults if this script is rerun in a customized project.
revoke all on table public.family_data from anon;
grant select, insert, update, delete on table public.family_data to authenticated;

 drop policy if exists "Families can read their own data" on public.family_data;
create policy "Families can read their own data"
  on public.family_data for select to authenticated
  using ((select auth.uid()) = user_id);

 drop policy if exists "Families can insert their own data" on public.family_data;
create policy "Families can insert their own data"
  on public.family_data for insert to authenticated
  with check ((select auth.uid()) = user_id);

 drop policy if exists "Families can update their own data" on public.family_data;
create policy "Families can update their own data"
  on public.family_data for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

 drop policy if exists "Families can delete their own data" on public.family_data;
create policy "Families can delete their own data"
  on public.family_data for delete to authenticated
  using ((select auth.uid()) = user_id);

create index if not exists family_data_user_id_idx on public.family_data(user_id);
