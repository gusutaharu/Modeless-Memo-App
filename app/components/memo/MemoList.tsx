import { Folder, SquarePen } from 'lucide-react';

import styles from '../memo/MemoList.module.scss';
import button from '../ui/Button.module.scss';

export type MemoListItem = {
  id: number;
  title: string;
  preview: string;
  date: string;
};

type MemoListProps = {
  memos?: MemoListItem[];
  onSelectMemo?: (id: number) => void;
};

const SELECTED = {
  id: 1,
  title: '今月のタスク',
  memoCount: 12,
};

const DEFAULT_MEMOS: MemoListItem[] = [
  {
    id: 1,
    title: '12/2のタスク',
    preview: '選択したメモの内容を表示',
    date: '2026年11月30日',
  },
  {
    id: 2,
    title: '週次ミーティングメモ',
    preview: 'モバイル時の3ペイン切り替えとヘッダー配置の確認',
    date: '2026年12月2日',
  },
  {
    id: 3,
    title: '買い物リスト',
    preview: '牛乳、パン、コーヒー豆',
    date: '2026年12月4日',
  },
];

export function MemoList({ onSelectMemo }: MemoListProps) {
  return (
    <div className={styles.container}>
      <div className={styles.top}>
        <div>
          <Folder />
        </div>
        <div>
          <p className={styles.folderTitle}>{SELECTED.title}</p>
          <p className={styles.memoCount}>
            <span>{SELECTED.memoCount}</span>件のメモ
          </p>
        </div>
      </div>
      <div className={styles.memoList}>
        <ul>
          {DEFAULT_MEMOS.map((memo) => {
            return (
              <li
                key={memo.id}
                className={styles.memo}
                onClick={() => onSelectMemo?.(memo.id)}
              >
                <p className={styles.memoTitle}>{memo.title}</p>
                <span className={styles.createdat}>{memo.date}</span>
              </li>
            );
          })}
        </ul>
      </div>
      <div className={styles.bottom}>
        <button className={button.button}>
          <SquarePen />
          メモを新規作成
        </button>
      </div>
    </div>
  );
}
