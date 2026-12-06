import IconButton from '../ui/IconButton.module.scss';
import styles from './Header.module.scss';

export function MobileHeader() {
  return (
    <header className={styles.mobileHeader}>
      <button className={IconButton.button}>戻る</button>
    </header>
  );
}
