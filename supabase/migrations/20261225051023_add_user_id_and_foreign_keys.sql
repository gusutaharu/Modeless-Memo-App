alter table public.folders
  add column if not exists user_id uuid null;

alter table public.memos
  add column if not exists user_id uuid null;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'folders_user_id_fkey'
      and conrelid = 'public.folders'::regclass
  ) then
    alter table public.folders
      add constraint folders_user_id_fkey
      foreign key (user_id) references auth.users(id) on delete cascade;
  end if;

  if not exists (
    select 1
    from pg_constraint
    where conname = 'memos_user_id_fkey'
      and conrelid = 'public.memos'::regclass
  ) then
    alter table public.memos
      add constraint memos_user_id_fkey
      foreign key (user_id) references auth.users(id) on delete cascade;
  end if;
end;
$$;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'memos_folder_id_fkey'
      and conrelid = 'public.memos'::regclass
  ) then
    alter table public.memos
      add constraint memos_folder_id_fkey
      foreign key (folder_id) references public.folders(id) on delete set null;
  end if;
end;
$$;