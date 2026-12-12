import Dexie, { type Table } from 'dexie';

export type FolderRecord = {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
};

export type MemoRecord = {
  id: string;
  folderId: string;
  title: string;
  content: string;
  updatedAt: string;
  deletedAt: string | null;
};

class MemoDatabase extends Dexie {
  folders!: Table<FolderRecord, string>;
  memos!: Table<MemoRecord, string>;

  constructor() {
    super('MemoAppDB');

    this.version(1).stores({
      folders: 'id, updatedAt, deletedAt',
      memos: 'id, folderId, updatedAt, deletedAt',
    });
  }
}

export const db = new MemoDatabase();
