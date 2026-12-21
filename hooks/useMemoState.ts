'use client';

import { useLiveQuery } from 'dexie-react-hooks';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { db, MemoRecord } from '../lib/db';
import {
  createFolder,
  createMemo,
  DEFAULT_MEMO_FOLDER_ID,
  ensureDefaultMemoFolder,
  getActiveFolders,
  getAllActiveMemos,
  getMemosByFolderId,
  moveMemo,
  seedMockDataIfEmpty,
  softDeleteFolder,
  softDeleteMemo,
  updateFolder,
  updateMemo,
} from '../lib/memoRepository';

export const ALL_MEMOS_ID = 'all';

export function useMemoState() {
  const [requestedFolderId, setSelectedFolderId] = useState<string | null>(
    null,
  );
  const [selectedMemoId, setSelectedMemoId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [folderBeforeSearch, setFolderBeforSearch] = useState<string | null>(
    null,
  );

  useEffect(() => {
    void (async () => {
      await seedMockDataIfEmpty();
      await ensureDefaultMemoFolder();
    })();
  }, []);

  const folders = useLiveQuery(() => getActiveFolders(), [], []);

  const defaultMemoFolder =
    folders.find((folder) => folder.id === DEFAULT_MEMO_FOLDER_ID) ?? null;

  const customFolders = folders.filter(
    (folder) => folder.id !== DEFAULT_MEMO_FOLDER_ID,
  );

  const activeMemos = useLiveQuery(
    async () => {
      const rows = await db.memos.toArray();
      return rows.filter((memo) => memo.deletedAt === null);
    },
    [],
    [],
  );

  const allMemoCount = activeMemos.length;

  const folderCounts = activeMemos.reduce<Record<string, number>>(
    (acc, memo) => {
      acc[memo.folderId] = (acc[memo.folderId] ?? 0) + 1;
      return acc;
    },
    {},
  );

  const selectedFolderId = requestedFolderId ?? ALL_MEMOS_ID;

  const memos = useLiveQuery(
    async () => {
      if (!selectedFolderId) return [];
      if (selectedFolderId === ALL_MEMOS_ID) {
        return getAllActiveMemos();
      }
      return getMemosByFolderId(selectedFolderId);
    },
    [selectedFolderId],
    [],
  );

  const selectedMemo =
    memos.find((memo) => memo.id === selectedMemoId) ?? memos[0] ?? null;

  const effectiveSelectedMemoId = selectedMemo?.id ?? null;

  const handleCreateMemo = async () => {
    try {
      const targetFolderId =
        selectedFolderId === ALL_MEMOS_ID
          ? (await ensureDefaultMemoFolder()).id
          : selectedFolderId;

      if (!targetFolderId) return;

      const created = await createMemo(targetFolderId, '新しいメモ', '');
      setSelectedMemoId(created.id);
    } catch (error) {
      console.error('メモの作成に失敗しました。', error);
      throw error;
    }
  };

  const handleCreateFolder = async () => {
    try {
      const created = await createFolder('新しいフォルダ');
      setSelectedFolderId(created.id);
      setSelectedMemoId(null);
    } catch (error) {
      console.error('フォルダの作成に失敗しました', error);
    }
  };

  const handleUpdateMemo = async (
    id: string,
    patch: Partial<Pick<MemoRecord, 'title' | 'content'>>,
  ) => {
    await updateMemo(id, patch);
  };

  const handleDeleteMemo = async (id: string) => {
    try {
      await softDeleteMemo(id);
      if (selectedMemoId === id) {
        setSelectedMemoId(null);
      }
    } catch (error) {
      console.error('メモの削除に失敗しました。', error);
    }
  };

  const handleDeleteFolder = async (folderId: string) => {
    try {
      await softDeleteFolder(folderId);
      if (selectedFolderId === folderId) {
        setSelectedFolderId(null);
        setSelectedMemoId(null);
      }
    } catch (error) {
      console.error('フォルダの削除に失敗しました', error);
    }
  };

  const handleRenameFolder = async (folderId: string, nextName: string) => {
    await updateFolder(folderId, nextName);
  };

  const handleMoveMemo = async (memoId: string, targetFolderId: string) => {
    try {
      await moveMemo(memoId, targetFolderId);
      setSelectedMemoId(null);
    } catch (error) {
      console.error('メモの移動に失敗しました', error);
    }
  };

  const handleSearchChange = useCallback(
    (nextQuery: string) => {
      const prevTrimmed = searchQuery.trim();
      const nextTrimmed = nextQuery.trim();

      setSearchQuery(nextQuery);

      if (prevTrimmed === '' && nextTrimmed !== '') {
        if (selectedFolderId !== ALL_MEMOS_ID && folderBeforeSearch === null) {
          setFolderBeforSearch(selectedFolderId);
        }
        setSelectedFolderId(ALL_MEMOS_ID);
        return;
      }
      if (prevTrimmed !== '' && nextTrimmed === '') {
        if (folderBeforeSearch !== null) {
          setSelectedFolderId(folderBeforeSearch);
          setFolderBeforSearch(null);
        }
      }
    },
    [searchQuery, selectedFolderId, folderBeforeSearch, setSelectedFolderId],
  );

  const handleClearSearch = useCallback(() => {
    handleSearchChange('');
  }, [handleSearchChange]);

  const normalizedSearchQuery = searchQuery.trim().toLowerCase();

  const filteredMemos = useMemo(() => {
    if (!normalizedSearchQuery) {
      return memos;
    }
    return activeMemos.filter((memo) => {
      const title = (memo.title ?? '').toLowerCase();
      const content = (memo.content ?? '').toLowerCase();

      return (
        title.includes(normalizedSearchQuery) ||
        content.includes(normalizedSearchQuery)
      );
    });
  }, [activeMemos, memos, normalizedSearchQuery]);

  return {
    allMemoCount,
    folders,
    defaultMemoFolder,
    customFolders,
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
    handleMoveMemo,
    searchQuery,
    handleSearchChange,
    handleClearSearch,
    filteredMemos,
  };
}
