import { MemoEditor } from '../memo/MemoEditor';
import { MemoList } from '../memo/MemoList';
import styles from './AppLayout.module.scss';
import { Header } from './header';
import { Sidebar } from './Sidebar';

export function Applayout() {
  return (
    <div className={styles.layout}>
      <aside className={styles.sidebarPane}>
        <Sidebar />
      </aside>
      <div className={styles.main}>
        <div className={styles.topHeader}>
          <Header />
        </div>
        <div className={styles.content}>
          <div className={styles.memoListPane}>
            <MemoList />
          </div>
          <main className={styles.editorPane}>
            <MemoEditor />
          </main>
        </div>
      </div>
    </div>
  );
}
