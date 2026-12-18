'use client';
import { Ellipsis, Folder, SquarePen } from 'lucide-react';
import { useEffect, useState } from 'react';

import { FolderRecord, MemoRecord } from '@/lib/db';

import styles from '../memo/MemoList.module.scss';
import button from '../ui/Button.module.scss';
import iconButton from '../ui/IconButton.module.scss';
import memoMenu from '../ui/MemoMenu.module.scss';

type MemoListProps = {
  folderName: string;
  memos: MemoRecord[];
  folders?: FolderRecord[];
  selectedMemoId: string | null;
  onSelectMemo?: (id: string) => void;
  onCreateMemo?: () => void;
  onDeleteMemo?: (id: string) => void;
  onMoveMemo?: (memoId: string, targetFolderId: string) => void;
  searchQuery: string;
};

export function MemoList({
  folderName,
  memos,
  folders = [],
  selectedMemoId,
  onSelectMemo,
  onCreateMemo,
  onDeleteMemo,
  onMoveMemo,
  searchQuery,
}: MemoListProps) {
  const [openMenuMemoId, setOpenMenuMemoId] = useState<string | null>(null);
  const [movingMemoId, setMovingMemoId] = useState<string | null>(null);

  const trimmedQuery = searchQuery.trim();
  const isSearching = trimmedQuery !== '';

  useEffect(() => {
    if (!openMenuMemoId && !movingMemoId) return;

    const handleClose = () => {
      setOpenMenuMemoId(null);
      setMovingMemoId(null);
    };
    window.addEventListener('click', handleClose);
    return () => window.removeEventListener('click', handleClose);
  }, [openMenuMemoId, movingMemoId]);

  const handleToggleMenu = (
    e: React.MouseEvent<HTMLButtonElement>,
    memoId: string,
  ) => {
    e.stopPropagation();
    setMovingMemoId(null);
    setOpenMenuMemoId((prev) => (prev === memoId ? null : memoId));
  };

  const handleOpenMovePicker = (
    e: React.MouseEvent<HTMLButtonElement>,
    memoId: string,
  ) => {
    e.stopPropagation();
    setOpenMenuMemoId(null);
    setMovingMemoId(memoId);
  };

  const handleSelectTargetFolder = (
    e: React.MouseEvent<HTMLButtonElement>,
    memoId: string,
    targetFolderId: string,
  ) => {
    e.stopPropagation();
    setMovingMemoId(null);
    onMoveMemo?.(memoId, targetFolderId);
  };

  const handleDeleteClick = (
    e: React.MouseEvent<HTMLButtonElement>,
    memoId: string,
  ) => {
    e.stopPropagation();
    setOpenMenuMemoId(null);
    setMovingMemoId(null);
    onDeleteMemo?.(memoId);
  };

  return (
    <div className={styles.container}>
      {isSearching ? (
        <div className={styles.top}>
          <div className={styles.rightSide}>
            <p className={styles.folderTitle}>検索結果</p>
            <p className={styles.memoCount}>
              <span>{memos.length}</span>件のメモ
            </p>
          </div>
        </div>
      ) : (
        <div className={styles.top}>
          <div>
            <Folder />
          </div>
          <div className={styles.rightSide}>
            <p className={styles.folderTitle}>{folderName}</p>
            <p className={styles.memoCount}>
              <span>{memos.length}</span>件のメモ
            </p>
          </div>
        </div>
      )}

      <div className={styles.memoList}>
        {memos.length === 0 ? (
          <p className={styles.emptyMemo}>
            {isSearching ? `一致するメモがありません。` : 'メモがありません。'}
          </p>
        ) : (
          <ul>
            {memos.map((memo) => {
              const isSelected = memo.id === selectedMemoId;
              const isMenuOpen = memo.id === openMenuMemoId;
              const isMoving = memo.id === movingMemoId;
              const movableFolders = folders.filter(
                (folder) => folder.id !== memo.folderId,
              );

              return (
                <li
                  key={memo.id}
                  className={styles.memo}
                  data-selected={isSelected}
                  onClick={() => onSelectMemo?.(memo.id)}
                >
                  <p className={styles.memoTitle}>{memo.title}</p>
                  <div className={styles.memoBottom}>
                    <span className={styles.createdat}>
                      {new Date(memo.updatedAt).toLocaleString('ja-JP', {
                        year: 'numeric',
                        month: '2-digit',
                        day: '2-digit',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                    <button
                      type="button"
                      className={`${iconButton.button} ${iconButton.sm}`}
                      aria-expanded={isMenuOpen || isMoving}
                      onClick={(e) => handleToggleMenu(e, memo.id)}
                    >
                      <Ellipsis size={12} />
                    </button>

                    {isMenuOpen && (
                      <div
                        className={memoMenu.memoMenu}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          className={memoMenu.memoMenuButton}
                          type="button"
                          onClick={(e) => handleOpenMovePicker(e, memo.id)}
                        >
                          移動
                        </button>
                        <button
                          className={memoMenu.memoMenuButton}
                          type="button"
                          onClick={(e) => handleDeleteClick(e, memo.id)}
                        >
                          削除
                        </button>
                      </div>
                    )}
                    {isMoving && (
                      <div
                        className={memoMenu.memoMenu}
                        onClick={(e) => e.stopPropagation()}
                      >
                        {movableFolders.length === 0 ? (
                          <span className={memoMenu.memoMenuLabel}>
                            移動先フォルダがありません
                          </span>
                        ) : (
                          movableFolders.map((folder) => (
                            <button
                              key={folder.id}
                              className={memoMenu.memoMenuButton}
                              type="button"
                              onClick={(e) =>
                                handleSelectTargetFolder(e, memo.id, folder.id)
                              }
                            >
                              <span className={memoMenu.memoMenuButtonText}>
                                {folder.name}
                              </span>
                            </button>
                          ))
                        )}
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      <div className={styles.bottom}>
        <button className={button.button} onClick={onCreateMemo}>
          <SquarePen />
          メモを新規作成
        </button>
      </div>
    </div>
  );
}
