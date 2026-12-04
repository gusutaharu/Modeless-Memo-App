import { Ellipsis, Folder, FolderPlusCorner } from 'lucide-react';

import Button from '../ui/Button.module.scss';
import IconButton from '../ui/IconButton.module.scss';
import styles from './Sidebar.module.scss';

function formatCount(count: number, max = 99): string {
  return count > max ? `${max}+` : count.toString();
}

export function Sidebar() {
  const FOLEDERS = [
    { id: 1, name: 'メモ１aaaaaaaaaaaaa', count: 300 },
    { id: 2, name: 'メモ２', count: 5 },
    { id: 3, name: 'メモ３', count: 2 },
    { id: 4, name: 'メモ４', count: 7 },
    { id: 5, name: 'メモ５', count: 1 },
    { id: 6, name: 'メモ６', count: 4 },
    { id: 7, name: 'メモ７', count: 6 },
    { id: 8, name: 'メモ８', count: 0 },
    { id: 9, name: 'メモ９', count: 8 },
    { id: 10, name: 'メモ１０', count: 2 },
    { id: 11, name: 'メモ１１', count: 3 },
    { id: 12, name: 'メモ１２', count: 5 },
    { id: 13, name: 'メモ１３', count: 1 },
    { id: 14, name: 'メモ１４', count: 4 },
    { id: 15, name: 'メモ１５', count: 6 },
    { id: 16, name: 'メモ１６', count: 0 },
    { id: 17, name: 'メモ１７', count: 2 },
    { id: 18, name: 'メモ１８', count: 3 },
    { id: 19, name: 'メモ１９', count: 5 },
    { id: 20, name: 'メモ２０', count: 1 },
  ];
  return (
    <aside className={styles.sidebar}>
      <div className={styles.top}>
        <button className={IconButton.button}>
          <FolderPlusCorner />
        </button>
      </div>
      <nav className={styles.folderNav}>
        <ul>
          {FOLEDERS.map((folder) => (
            <li key={folder.id} className={styles.folder}>
              <span className={styles.folderIcon}>
                <Folder size={32} />
                <span className={styles.folderCount}>
                  {formatCount(folder.count)}
                </span>
              </span>
              <p className={styles.folderName}>{folder.name}</p>
              <button className={`${IconButton.button} ${IconButton.sm}`}>
                <Ellipsis size={16} />
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div>
        <button className={Button.button}>
          <FolderPlusCorner />
          フォルダを作成
        </button>
      </div>
    </aside>
  );
}
