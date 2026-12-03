-- Run once in Supabase Dashboard → SQL Editor.
create table if not exists public.gotham_saves (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.gotham_saves enable row level security;
drop policy if exists "Users can read their own Gotham save" on public.gotham_saves;
create policy "Users can read their own Gotham save" on public.gotham_saves
  for select to authenticated using ((select auth.uid()) = user_id);
drop policy if exists "Users can insert their own Gotham save" on public.gotham_saves;
create policy "Users can insert their own Gotham save" on public.gotham_saves
  for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "Users can update their own Gotham save" on public.gotham_saves;
create policy "Users can update their own Gotham save" on public.gotham_saves
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
