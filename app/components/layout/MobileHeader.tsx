import { Ellipsis, FolderPlusCorner, SquarePen, User } from 'lucide-react';

import { MobileStep } from '@/lib/definitions';

import IconButton from '../ui/IconButton.module.scss';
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
};

export function MobileHeader({
  activeStep,
  onBack,
  onCreateMemo,
  onCreateFolder,
  searchQuery,
  onSearchChange,
  onClearSearch,
}: MobileHeaderProps) {
  const canGoBack = activeStep !== 'folders';
  const isFoldersStep = activeStep === 'folders';
  const isListStep = activeStep === 'list';
  const isEditorStep = activeStep === 'editor';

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
        {isEditorStep && (
          <button className={IconButton.button}>
            <Ellipsis />
          </button>
        )}
        <button className={IconButton.button}>
          <User />
        </button>
      </div>
    </header>
  );
}
