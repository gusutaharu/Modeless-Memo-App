import { Main } from './components/layout/Main';
import { Sidebar } from './components/layout/Sidebar';
import styles from './MemoApp.module.scss';

export default function Home() {
  return (
    <div className={styles.memoApp}>
      <Sidebar />
      <Main />
    </div>
  );
}
