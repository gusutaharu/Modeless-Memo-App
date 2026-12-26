alter table public.folders enable row level security;
alter table public.memos enable row level security;

drop policy if exists "folders_select_own" on public.folders;
create policy "folders_select_own"
  on public.folders
  for select
  using (user_id = (select auth.uid()));

drop policy if exists "folders_insert_own" on public.folders;
create policy "folders_insert_own"
  on public.folders
  for insert
  with check (user_id = (select auth.uid()));

drop policy if exists "folders_update_own" on public.folders;
create policy "folders_update_own"
  on public.folders
  for update
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

drop policy if exists "folders_delete_own" on public.folders;
create policy "folders_delete_own"
  on public.folders
  for delete
  using (user_id = (select auth.uid()));

drop policy if exists "memos_select_own" on public.memos;
create policy "memos_select_own"
  on public.memos
  for select
  using (user_id = (select auth.uid()));

drop policy if exists "memos_insert_own" on public.memos;
create policy "memos_insert_own"
  on public.memos
  for insert
  with check (user_id = (select auth.uid()));

drop policy if exists "memos_update_own" on public.memos;
create policy "memos_update_own"
  on public.memos
  for update
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

drop policy if exists "memos_delete_own" on public.memos;
create policy "memos_delete_own"
  on public.memos
  for delete
  using (user_id = (select auth.uid()));