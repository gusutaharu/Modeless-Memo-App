import { PanelLeft, Search, SquarePen, User } from 'lucide-react';

import IconButton from '../ui/IconButton.module.scss';
import styles from './Header.module.scss';

type DeskTopHeaderProps = {
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
  onCreateMemo: () => void;
};

export function DesktopHeader({
  isSidebarOpen,
  onToggleSidebar,
  onCreateMemo,
}: DeskTopHeaderProps) {
  return (
    <header className={styles.desktopHeader}>
      <button
        className={IconButton.button}
        onClick={onToggleSidebar}
        aria-expanded={isSidebarOpen}
      >
        <PanelLeft />
      </button>
      <div className={styles.search}>
        <Search className={styles.searchIcon} />
        <input className={styles.input} placeholder="検索" />
      </div>
      <div className={styles.rightSide}>
        <button className={IconButton.button} onClick={onCreateMemo}>
          <SquarePen />
        </button>
        <button className={IconButton.button}>
          <User />
        </button>
      </div>
    </header>
  );
}
