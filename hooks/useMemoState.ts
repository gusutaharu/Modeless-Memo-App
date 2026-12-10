'use client';

import { useLiveQuery } from 'dexie-react-hooks';
import { useEffect, useState } from 'react';

import { db, MemoRecord } from '../lib/db';
import {
  createFolder,
  createMemo,
  getActiveFolders,
  getAllActiveMemos,
  getMemosByFolderId,
  seedMockDataIfEmpty,
  softDeleteFolder,
  softDeleteMemo,
  updateFolder,
  updateMemo,
} from '../lib/memoRepository';

export function useMemoState() {
  const [requestedFolderId, setSelectedFolderId] = useState<string | null>(
    null,
  );
  const [selectedMemoId, setSelectedMemoId] = useState<string | null>(null);

  useEffect(() => {
    void seedMockDataIfEmpty();
  }, []);

  const folders = useLiveQuery(() => getActiveFolders(), [], []);

  const activeMemos = useLiveQuery(
    async () => {
      const rows = await db.memos.toArray();
      return rows.filter((memo) => memo.deletedAt === null);
    },
    [],
    [],
  );

  const folderCounts = activeMemos.reduce<Record<string, number>>(
    (acc, memo) => {
      acc[memo.folderId] = (acc[memo.folderId] ?? 0) + 1;
      return acc;
    },
    {},
  );

  const selectedFolderId = requestedFolderId ?? folders[0]?.id ?? null;

  const memos = useLiveQuery(
    async () => {
      if (!selectedFolderId) return [];
      if (selectedFolderId === 'all') {
        return getAllActiveMemos();
      }
      return getMemosByFolderId(selectedFolderId);
    },
    [selectedFolderId],
    [],
  );

  const allMemoCount =
    useLiveQuery(async () => {
      const all = await db.memos.toArray();
      return all.filter((memo) => memo.deletedAt === null).length;
    }, []) ?? 0;

  const selectedMemo =
    memos.find((memo) => memo.id === selectedMemoId) ?? memos[0] ?? null;

  const effectiveSelectedMemoId = selectedMemo?.id ?? null;

  const handleCreateMemo = async () => {
    if (!selectedFolderId) return;
    const created = await createMemo(selectedFolderId, '新しいメモ', '');
    setSelectedMemoId(created.id);
  };

  const handleCreateFolder = async () => {
    const created = await createFolder('新しいフォルダ');
    setSelectedFolderId(created.id);
    setSelectedMemoId(null);
  };

  const handleUpdateMemo = async (
    id: string,
    patch: Partial<Pick<MemoRecord, 'title' | 'content'>>,
  ) => {
    await updateMemo(id, patch);
  };

  const handleDeleteMemo = async (id: string) => {
    await softDeleteMemo(id);
    if (selectedMemoId === id || selectedMemoId === id) {
      setSelectedMemoId(null);
    }
  };

  const handleDeleteFolder = async (folderId: string) => {
    await softDeleteFolder(folderId);
    if (selectedFolderId === folderId) {
      setSelectedFolderId(null);
      setSelectedMemoId(null);
    }
  };

  const handleRenameFolder = async (folderId: string, nextName: string) => {
    await updateFolder(folderId, nextName);
  };

  return {
    allMemoCount,
    folders,
    folderCounts,
    selectedFolderId,
    setSelectedFolderId,
    memos,
    selectedMemo,
    selectedMemoId: effectiveSelectedMemoId,
    setSelectedMemoId,
    handleCreateFolder,
    handleCreateMemo,
    handleUpdateMemo,
    handleDeleteMemo,
    handleDeleteFolder,
    handleRenameFolder,
  };
}
