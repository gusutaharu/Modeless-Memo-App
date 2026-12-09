import { Ellipsis, FolderPlusCorner, SquarePen, User } from 'lucide-react';

import { MobileStep } from '@/lib/definitions';

import IconButton from '../ui/IconButton.module.scss';
import styles from './Header.module.scss';

type MobileHeaderProps = {
  activeStep: MobileStep;
  onBack: () => void;
  onCreateMemo: () => void;
  onCreateFolder: () => void;
};

export function MobileHeader({
  activeStep,
  onBack,
  onCreateMemo,
  onCreateFolder,
}: MobileHeaderProps) {
  const canGoBack = activeStep !== 'folders';
  const isFoldersStep = activeStep === 'folders';
  const isListStep = activeStep === 'list';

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
        <button className={IconButton.button}>
          <Ellipsis />
        </button>
        <button className={IconButton.button}>
          <User />
        </button>
      </div>
    </header>
  );
}
