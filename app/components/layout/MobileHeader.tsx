import { Ellipsis, FolderPlusCorner, SquarePen, User } from 'lucide-react';
import { useEffect, useState } from 'react';

import { FolderRecord, MemoRecord } from '@/lib/db';
import { MobileStep } from '@/lib/definitions';

import IconButton from '../ui/IconButton.module.scss';
import memoMenu from '../ui/MemoMenu.module.scss';
import { SearchInput } from '../ui/SearchInput';
import styles from './Header.module.scss';

type MobileHeaderProps = {
  activeStep: MobileStep;
  onBack: () => void;
  onCreateMemo: () => void;
  onCreateFolder: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onClearSearch: () => void;
  folders: FolderRecord[];
  selectedMemo: MemoRecord | null;
  selectedMemoId: string;
  onMoveMemo?: (memoId: string, targetFolderId: string) => void;
  onDeleteMemo?: (id: string) => void;
};

export function MobileHeader({
  activeStep,
  onBack,
  onCreateMemo,
  onCreateFolder,
  searchQuery,
  onSearchChange,
  onClearSearch,
  folders,
  selectedMemo,
  selectedMemoId,
  onMoveMemo,
  onDeleteMemo,
}: MobileHeaderProps) {
  const canGoBack = activeStep !== 'folders';
  const isFoldersStep = activeStep === 'folders';
  const isListStep = activeStep === 'list';
  const isEditorStep = activeStep === 'editor';
  const [openMenuMemo, setOpenMenuMemo] = useState<boolean>(false);
  const [movingMemo, setMovingMemo] = useState<boolean>(false);

  const isMenuOpen = openMenuMemo === true;
  const isMoving = movingMemo === true;
  const movableFolders = folders.filter(
    (folder) => folder.id !== selectedMemo?.folderId,
  );

  useEffect(() => {
    if (!openMenuMemo && !movingMemo) return;

    const handleClose = () => {
      setOpenMenuMemo(false);
      setMovingMemo(false);
    };
    window.addEventListener('click', handleClose);
    return () => window.removeEventListener('click', handleClose);
  }, [openMenuMemo, movingMemo]);

  const handleToggleMenu = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setMovingMemo(false);
    setOpenMenuMemo(!openMenuMemo);
  };

  const handleOpenMovePicker = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setOpenMenuMemo(false);
    setMovingMemo(!movingMemo);
  };

  const handleSelectTargetFolder = (
    e: React.MouseEvent<HTMLButtonElement>,
    targetFolderId: string,
  ) => {
    e.stopPropagation();
    setMovingMemo(false);
    onMoveMemo?.(selectedMemoId, targetFolderId);
  };

  const handleDeleteClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setOpenMenuMemo(false);
    setMovingMemo(false);
    onDeleteMemo?.(selectedMemoId);
  };

  return (
    <header className={styles.mobileHeader}>
      <div className={styles.mobileLeftSide}>
        {canGoBack && (
          <button
            className={`${IconButton.button} ${styles.backButton}`}
            onClick={onBack}
          >
            戻る
          </button>
        )}
      </div>
      {!isEditorStep && (
        <div className={styles.center}>
          <SearchInput
            value={searchQuery}
            onChange={onSearchChange}
            onClear={onClearSearch}
            placeholder="メモを検索..."
          />
        </div>
      )}
      <div className={styles.rightSide}>
        {isFoldersStep && (
          <button className={IconButton.button} onClick={onCreateFolder}>
            <FolderPlusCorner />
          </button>
        )}
        {isListStep && (
          <button className={IconButton.button} onClick={onCreateMemo}>
            <SquarePen />
          </button>
        )}
        {isEditorStep && selectedMemo && (
          <button
            className={IconButton.button}
            onClick={(e) => handleToggleMenu(e)}
          >
            <Ellipsis />
          </button>
        )}
        {isMenuOpen && (
          <div
            className={memoMenu.memoMenu}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className={memoMenu.memoMenuButton}
              type="button"
              onClick={(e) => handleOpenMovePicker(e)}
            >
              移動
            </button>
            <button
              className={memoMenu.memoMenuButton}
              type="button"
              onClick={(e) => handleDeleteClick(e)}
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
              <span className={memoMenu.memoMenuButton}>
                移動先フォルダがありません
              </span>
            ) : (
              movableFolders.map((folder) => (
                <button
                  key={folder.id}
                  className={memoMenu.memoMenuButton}
                  type="button"
                  onClick={(e) => handleSelectTargetFolder(e, folder.id)}
                >
                  {folder.name}
                </button>
              ))
            )}
          </div>
        )}
        <button className={IconButton.button}>
          <User />
        </button>
      </div>
    </header>
  );
}
