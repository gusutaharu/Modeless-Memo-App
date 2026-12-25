create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_folders_updated_at on public.folders;
create trigger set_folders_updated_at
  before update on public.folders
  for each row
  execute function public.set_updated_at();

drop trigger if exists set_memos_updated_at on public.memos;
create trigger set_memos_updated_at
  before update on public.memos
  for each row
  execute function public.set_updated_at();

create index if not exists folders_user_id_idx
  on public.folders (user_id);

create index if not exists folders_updated_at_idx
  on public.folders (updated_at desc);

create index if not exists memos_user_id_idx
  on public.memos (user_id);

create index if not exists memos_folder_id_idx
  on public.memos (folder_id);

create index if not exists memos_updated_at_idx
  on public.memos (updated_at desc);