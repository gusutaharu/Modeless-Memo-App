'use client';

import { Ellipsis, Folder, FolderPlusCorner } from 'lucide-react';
import { useEffect, useState } from 'react';

import { ALL_MEMOS_ID } from '@/hooks/useMemoState';
import { FolderRecord } from '@/lib/db';

import Button from '../ui/Button.module.scss';
import IconButton from '../ui/IconButton.module.scss';
import styles from './Sidebar.module.scss';

type SidebarProps = {
  defaultMemoFolder?: FolderRecord | null;
  customFolders: FolderRecord[];
  folderCounts: Record<string, number>;
  allMemoCount?: number;
  selectedFolderId?: string | null;
  onSelectFolder?: (id: string) => void;
  onCreateFolder?: () => void;
  onDeleteFolder?: (id: string) => void;
  onRenameFolder?: (id: string, nextName: string) => void;
};

function formatCount(count: number | undefined | null, max = 99): string {
  const safeCount = count ?? 0;
  return safeCount > max ? `${max}+` : String(safeCount);
}

export function Sidebar({
  defaultMemoFolder = null,
  customFolders,
  allMemoCount,
  folderCounts,
  selectedFolderId,
  onSelectFolder,
  onCreateFolder,
  onDeleteFolder,
  onRenameFolder,
}: SidebarProps) {
  const [openMenuFolderId, setOpenMenuFolderId] = useState<string | null>(null);
  const [renamingFolderId, setRenamingFolderId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');

  useEffect(() => {
    if (!openMenuFolderId) return;

    const handleClose = () => setOpenMenuFolderId(null);
    window.addEventListener('click', handleClose);
    return () => window.removeEventListener('click', handleClose);
  }, [openMenuFolderId]);

  useEffect(() => {
    if (!renamingFolderId) return;

    const handleCloseRename = () => {
      setRenamingFolderId(null);
      setRenameValue('');
    };

    window.addEventListener('click', handleCloseRename);
    return () => window.removeEventListener('click', handleCloseRename);
  }, [renamingFolderId]);

  const handleOpenRename = (
    e: React.MouseEvent<HTMLButtonElement>,
    folder: FolderRecord,
  ) => {
    e.stopPropagation();
    setOpenMenuFolderId(null);
    setRenamingFolderId(folder.id);
    setRenameValue(folder.name);
  };

  const handleSubmitRename = (
    e: React.FormEvent<HTMLFormElement>,
    folderId: string,
  ) => {
    e.preventDefault();
    const trimmed = renameValue.trim();
    setRenamingFolderId(null);
    if (!trimmed) return;
    onRenameFolder?.(folderId, trimmed);
  };

  const handleToggleMenu = (
    e: React.MouseEvent<HTMLButtonElement>,
    folderId: string,
  ) => {
    e.stopPropagation();
    setRenamingFolderId(null);
    setOpenMenuFolderId((prev) => (prev === folderId ? null : folderId));
  };

  const handleDeleteClick = (
    e: React.MouseEvent<HTMLButtonElement>,
    folderId: string,
  ) => {
    e.stopPropagation();
    setOpenMenuFolderId(null);
    onDeleteFolder?.(folderId);
  };

  const isAllSelected = selectedFolderId === ALL_MEMOS_ID;
  const isDefaultMemoSelected =
    Boolean(defaultMemoFolder) && selectedFolderId === defaultMemoFolder?.id;

  return (
    <div className={styles.sidebar}>
      <div className={styles.top}>
        <button className={IconButton.button} onClick={onCreateFolder}>
          <FolderPlusCorner />
        </button>
      </div>
      <nav className={styles.folderNav}>
        <ul>
          <li
            className={styles.folder}
            data-selected={isAllSelected}
            onClick={() => onSelectFolder?.('all')}
          >
            <span className={styles.folderIcon}>
              <Folder size={32} />
              <span className={styles.folderCount}>{allMemoCount}</span>
            </span>
            <p className={styles.folderName}>すべてのメモ</p>
          </li>
          {defaultMemoFolder && (
            <li
              className={styles.folder}
              data-selected={isDefaultMemoSelected}
              onClick={() => onSelectFolder?.(defaultMemoFolder.id)}
            >
              <span className={styles.folderIcon}>
                <Folder size={32} />
                <span className={styles.folderCount}>
                  {folderCounts[defaultMemoFolder.id] ?? 0}
                </span>
              </span>
              <p className={styles.folderName}>{defaultMemoFolder.name}</p>
            </li>
          )}
          {customFolders.map((folder) => {
            const isSelected = folder.id === selectedFolderId;
            const isMenuOpen = folder.id === openMenuFolderId;
            const isRenaming = folder.id === renamingFolderId;
            return (
              <li
                key={folder.id}
                className={styles.folder}
                data-selected={isSelected}
                onClick={() => onSelectFolder?.(folder.id)}
              >
                <span className={styles.folderIcon}>
                  <Folder size={32} />
                  <span className={styles.folderCount}>
                    {formatCount(folderCounts[folder.id])}
                  </span>
                </span>
                <p className={styles.folderName}>{folder.name}</p>
                <button
                  className={`${IconButton.button} ${IconButton.sm}`}
                  aria-expanded={isMenuOpen}
                  onClick={(e) => handleToggleMenu(e, folder.id)}
                >
                  <Ellipsis size={16} />
                </button>
                {isMenuOpen && (
                  <div
                    role="menu"
                    onClick={(e) => e.stopPropagation()}
                    className={styles.folderMenu}
                  >
                    <button
                      className={styles.folderMenuButton}
                      onClick={(e) => handleOpenRename(e, folder)}
                    >
                      タイトルの変更
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={(e) => handleDeleteClick(e, folder.id)}
                      className={styles.folderMenuButton}
                    >
                      削除
                    </button>
                  </div>
                )}
                {isRenaming && (
                  <form
                    onClick={(e) => e.stopPropagation()}
                    onSubmit={(e) => handleSubmitRename(e, folder.id)}
                    className={styles.renameMenu}
                  >
                    <input
                      type="text"
                      value={renameValue}
                      autoFocus
                      onChange={(e) => setRenameValue(e.target.value)}
                    />
                    <div className={styles.renameMenuBottom}>
                      <button className={styles.renameMenuButton} type="submit">
                        保存
                      </button>
                      <button
                        className={styles.renameMenuButton}
                        type="button"
                        onClick={() => setRenamingFolderId(null)}
                      >
                        キャンセル
                      </button>
                    </div>
                  </form>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
      <div className={styles.bottom}>
        <button className={Button.button} onClick={onCreateFolder}>
          <FolderPlusCorner />
          フォルダを作成
        </button>
      </div>
    </div>
  );
}
