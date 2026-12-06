import { MemoEditor } from '../memo/MemoEditor';
import { MemoList } from '../memo/MemoList';
import { Header } from './DesktopHeader';
import styles from './Main.module.scss';

export function Main() {
  return (
    <div className={styles.main}>
      <Header />
      <div className={styles.content}>
        <MemoList />
        <MemoEditor />
      </div>
    </div>
  );
}
