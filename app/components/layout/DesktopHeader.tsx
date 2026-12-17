import { PanelLeft, SquarePen, User } from 'lucide-react';

import IconButton from '../ui/IconButton.module.scss';
import { SearchInput } from '../ui/SearchInput';
import styles from './Header.module.scss';

type DeskTopHeaderProps = {
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
  onCreateMemo: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onClearSearch: () => void;
};

export function DesktopHeader({
  isSidebarOpen,
  onToggleSidebar,
  onCreateMemo,
  searchQuery,
  onSearchChange,
  onClearSearch,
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
      <SearchInput
        value={searchQuery}
        onChange={onSearchChange}
        onClear={onClearSearch}
      />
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
