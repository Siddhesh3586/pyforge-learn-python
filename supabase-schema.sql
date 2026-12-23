-- PyForge progress sync schema
-- Run this once in Supabase Dashboard -> SQL Editor.
-- Contract used by auth.js: one public.progress row per authenticated user.
-- The browser uses only the public anon/publishable key + the user's JWT.
-- Row Level Security below ensures a user can access only their own row.

create table if not exists public.progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.progress enable row level security;

drop policy if exists "Users can read own progress" on public.progress;
create policy "Users can read own progress"
  on public.progress
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own progress" on public.progress;
create policy "Users can insert own progress"
  on public.progress
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own progress" on public.progress;
create policy "Users can update own progress"
  on public.progress
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- No delete policy is needed: account deletion cascades from auth.users.
-- Dashboard setup reminder:
-- 1. Authentication -> Providers -> Email: enable Email provider.
-- 2. For instant signup/login, disable "Confirm email".
-- 3. Project Settings -> API: copy Project URL + anon/publishable key into auth.js.
-- 4. Never copy the service_role/secret key into this public website.
