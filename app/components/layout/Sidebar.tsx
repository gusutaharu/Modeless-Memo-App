import { Ellipsis, Folder, FolderPlusCorner } from 'lucide-react';

import Button from '../ui/Button.module.scss';
import IconButton from '../ui/IconButton.module.scss';
import styles from './Sidebar.module.scss';

export type SidebarFolder = {
  id: number;
  name: string;
  count: number;
};

type SidebarProps = {
  folders?: SidebarFolder[];
  selectedFolderId?: number | null;
  onSelectFolder?: (id: number) => void;
};

const DEFAULT_FOLDERS: SidebarFolder[] = [
  { id: 1, name: 'メモ１', count: 1 },
  { id: 2, name: '仕事・タスク', count: 2 },
  { id: 3, name: '買い物・生活', count: 3 },
];

function formatCount(count: number, max = 99): string {
  return count > max ? `${max}+` : count.toString();
}

export function Sidebar({
  folders = DEFAULT_FOLDERS,
  selectedFolderId = 1,
  onSelectFolder,
}: SidebarProps) {
  return (
    <div className={styles.sidebar}>
      <div className={styles.top}>
        <button className={IconButton.button}>
          <FolderPlusCorner />
        </button>
      </div>
      <nav className={styles.folderNav}>
        <ul>
          {folders.map((folder) => {
            const isSelected = folder.id === selectedFolderId;
            return (
              <li
                key={folder.id}
                className={styles.folder}
                data-selected={isSelected}
                onClick={() => onSelectFolder?.(folder.id)}
              >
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
            );
          })}
        </ul>
      </nav>
      <div className={styles.bottom}>
        <button className={Button.button}>
          <FolderPlusCorner />
          フォルダを作成
        </button>
      </div>
    </div>
  );
}
