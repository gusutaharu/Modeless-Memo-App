import { FolderRecord } from './db';

export type MobileStep = 'folders' | 'list' | 'editor';

export type SidebarFolder = {
  id: FolderRecord['id'];
  name: FolderRecord['name'];
};

export type MemoListItem = {
  id: string;
  title: string;
  preview: string;
  date: string;
};
