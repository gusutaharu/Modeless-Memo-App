'use client';
import { Ellipsis, Folder, SquarePen } from 'lucide-react';
import { useEffect, useState } from 'react';

import { MemoRecord } from '@/lib/db';

import styles from '../memo/MemoList.module.scss';
import button from '../ui/Button.module.scss';
import iconButton from '../ui/IconButton.module.scss';

type MemoListProps = {
  folderName: string;
  memos: MemoRecord[];
  selectedMemoId: string | null;
  onSelectMemo?: (id: string) => void;
  onCreateMemo?: () => void;
  onDeleteMemo?: (id: string) => void;
};

export function MemoList({
  folderName,
  memos,
  selectedMemoId,
  onSelectMemo,
  onCreateMemo,
  onDeleteMemo,
}: MemoListProps) {
  const [openMenuMemoId, setOpenMenuMemoId] = useState<string | null>(null);

  useEffect(() => {
    if (!openMenuMemoId) return;

    const handleClose = () => setOpenMenuMemoId(null);
    window.addEventListener('click', handleClose);
    return () => window.removeEventListener('click', handleClose);
  }, [openMenuMemoId]);

  const handleToggleMenu = (
    e: React.MouseEvent<HTMLButtonElement>,
    memoId: string,
  ) => {
    e.stopPropagation();
    setOpenMenuMemoId((prev) => (prev === memoId ? null : memoId));
  };

  const handleDeleteClick = (
    e: React.MouseEvent<HTMLButtonElement>,
    memoId: string,
  ) => {
    e.stopPropagation();
    setOpenMenuMemoId(null);
    onDeleteMemo?.(memoId);
  };

  return (
    <div className={styles.container}>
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
      <div className={styles.memoList}>
        {memos.length === 0 ? (
          <p className={styles.emptyMemo}>メモがありません。</p>
        ) : (
          <ul>
            {memos.map((memo) => {
              const isSelected = memo.id === selectedMemoId;
              const isMenuOpen = memo.id === openMenuMemoId;
              return (
                <li
                  key={memo.id}
                  className={styles.memo}
                  data-selected={isSelected}
                  onClick={() => onSelectMemo?.(memo.id)}
                >
                  <p className={styles.memoTitle}>{memo.title}</p>
                  <div className={styles.memoBottom}>
                    <span className={styles.createdat}>{memo.updatedAt}</span>
                    <button
                      className={`${iconButton.button} ${iconButton.sm} `}
                      aria-expanded={isMenuOpen}
                      onClick={(e) => handleToggleMenu(e, memo.id)}
                    >
                      <Ellipsis size={12} />
                    </button>
                    {isMenuOpen && (
                      <div
                        className={styles.memoMenu}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          className={styles.memoMenuButton}
                          type="button"
                          role="menuitem"
                          onClick={(e) => handleDeleteClick(e, memo.id)}
                        >
                          削除
                        </button>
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
