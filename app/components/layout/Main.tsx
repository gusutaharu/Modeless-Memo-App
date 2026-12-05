import { PanelLeft, Search, SquarePen, User } from 'lucide-react';

import { MemoEditor } from '../memo/MemoEditor';
import { MemoList } from '../memo/MemoList';
import IconButton from '../ui/IconButton.module.scss';
import styles from './Main.module.scss';

export function Main() {
  return (
    <div className={styles.main}>
      <header className={styles.header}>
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
      <div className={styles.content}>
        <MemoList />
        <MemoEditor />
      </div>
    </div>
  );
}
