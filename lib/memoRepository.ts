import { db, type FolderRecord, type MemoRecord } from './db';

const nowIso = () => new Date().toISOString();

export async function getActiveFolders(): Promise<FolderRecord[]> {
  const rows = await db.folders.toArray();
  return rows
    .filter((folder) => folder.deletedAt === null)
    .sort((a, b) => a.updatedAt.localeCompare(b.updatedAt));
}

export async function createFolder(name: string): Promise<FolderRecord> {
  const now = nowIso();
  const folder: FolderRecord = {
    id: crypto.randomUUID(),
    name: name.trim() || '無題のフォルダ',
    updatedAt: now,
    deletedAt: null,
  };

  await db.folders.add(folder);
  return folder;
}

export async function seedMockDataIfEmpty(): Promise<FolderRecord[]> {
  const existingFolders = await db.folders.toArray();
  const activeFolders = existingFolders.filter((f) => f.deletedAt === null);

  if (activeFolders.length > 0) {
    return activeFolders.sort((a, b) => a.updatedAt.localeCompare(b.updatedAt));
  }

  const now = nowIso();
  const inboxId = crypto.randomUUID();
  const workId = crypto.randomUUID();
  const lifeId = crypto.randomUUID();

  const mockFolders: FolderRecord[] = [
    { id: inboxId, name: 'すべてのメモ', updatedAt: now, deletedAt: null },
    { id: workId, name: '仕事・タスク', updatedAt: now, deletedAt: null },
    { id: lifeId, name: '買い物・生活', updatedAt: now, deletedAt: null },
  ];

  const mockMemos: MemoRecord[] = [
    {
      id: crypto.randomUUID(),
      folderId: inboxId,
      title: 'Dexie.js 動作確認メモ',
      content: 'ブラウザをリロードしてもこの内容が残っていれば成功です。',
      updatedAt: now,
      deletedAt: null,
    },
    {
      id: crypto.randomUUID(),
      folderId: workId,
      title: '3ペインレイアウトの調整項目',
      content: '- モバイルヘッダーの切り替え\n- サイドバー開閉アニメーション',
      updatedAt: now,
      deletedAt: null,
    },
    {
      id: crypto.randomUUID(),
      folderId: lifeId,
      title: '週末の買い物リスト',
      content: '- コーヒー豆\n- 食パン\n- 卵',
      updatedAt: now,
      deletedAt: null,
    },
    {
      id: crypto.randomUUID(),
      folderId: lifeId,
      title: 'ヨガ',
      content: '長時間のヨガ',
      updatedAt: now,
      deletedAt: null,
    },
  ];

  await db.transaction('rw', db.folders, db.memos, async () => {
    await db.folders.bulkAdd(mockFolders);
    await db.memos.bulkAdd(mockMemos);
  });

  return mockFolders;
}

export async function getMemosByFolderId(
  folderId: string,
): Promise<MemoRecord[]> {
  const rows = await db.memos.where('folderId').equals(folderId).toArray();
  return rows
    .filter((memo) => memo.deletedAt === null)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export async function createMemo(
  folderId: string,
  title = '',
  content = '',
): Promise<MemoRecord> {
  const now = nowIso();
  const memo: MemoRecord = {
    id: crypto.randomUUID(),
    folderId,
    title,
    content,
    updatedAt: now,
    deletedAt: null,
  };

  await db.memos.add(memo);
  return memo;
}

export async function updateMemo(
  id: string,
  patch: Partial<Pick<MemoRecord, 'title' | 'content'>>,
): Promise<void> {
  await db.memos.update(id, {
    ...patch,
    updatedAt: nowIso(),
  });
}

export async function softDeleteMemo(id: string): Promise<void> {
  const now = nowIso();
  await db.memos.update(id, {
    deletedAt: now,
    updatedAt: now,
  });
}

export async function softDeleteFolder(folderId: string): Promise<void> {
  const now = nowIso();
  await db.transaction('rw', db.folders, db.memos, async () => {
    await db.folders.update(folderId, {
      deletedAt: now,
      updatedAt: now,
    });

    await db.memos.where('folderId').equals(folderId).modify({
      deletedAt: now,
      updatedAt: now,
    });
  });
}

export async function updateFolder(id: string, name: string): Promise<void> {
  const trimmed = name.trim();
  if (!trimmed) return;

  await db.folders.update(id, {
    name: trimmed,
    updatedAt: nowIso(),
  });
}

export async function getAllActiveMemos(): Promise<MemoRecord[]> {
  const all = await db.memos.toArray();
  return all
    .filter((memo) => memo.deletedAt === null)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}
