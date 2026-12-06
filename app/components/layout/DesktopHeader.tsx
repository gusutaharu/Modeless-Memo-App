import { PanelLeft, Search, SquarePen, User } from 'lucide-react';

import IconButton from '../ui/IconButton.module.scss';
import styles from './Header.module.scss';

export function DesktopHeader() {
  return (
    <header className={styles.desktopHeader}>
      <button className={IconButton.button}>
        <PanelLeft />
      </button>
      <div className={styles.search}>
        <Search className={styles.searchIcon} />
        <input className={styles.input} placeholder="検索" />
      </div>
      <div className={styles.rightSide}>
        <button className={IconButton.button}>
          <SquarePen />
        </button>
        <button className={IconButton.button}>
          <User />
        </button>
      </div>
    </header>
  );
}
