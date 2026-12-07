export type MobileStep = 'folders' | 'list' | 'editor';

export type SidebarFolder = {
  id: number;
  name: string;
  count: number;
};

export type MemoListItem = {
  id: number;
  title: string;
  preview: string;
  date: string;
};
