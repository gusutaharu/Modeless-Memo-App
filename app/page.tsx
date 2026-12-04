import { Sidebar } from './components/layout/Sidebar';
import styles from './MemoApp.module.scss';

export default function Home() {
  return (
    <div className={styles.memoApp}>
      <Sidebar />
      <div>
        <header></header>
        <section></section>
        <main></main>
      </div>
    </div>
  );
}
