import { Folder, SquarePen } from 'lucide-react';

import styles from '../memo/MemoList.module.scss';
import button from '../ui/Button.module.scss';

export function MemoList() {
  const SELECTED = {
    id: 1,
    title: '今月のタスク',
    memoCount: 12,
  };
  const MEMO_LIST = [
    {
      id: 1,
      title: '12/1のタスクああああああaaaaaaaaaaaa',
      createdat: '11/30111111111111111111111111111111111111111111',
    },
    { id: 2, title: '12/2のタスク', createdat: '11/29' },
    { id: 3, title: '12/3のタスク', createdat: '11/28' },
    { id: 4, title: '12/1のタスク', createdat: '11/30' },
    { id: 5, title: '12/2のタスク', createdat: '11/29' },
    { id: 6, title: '12/3のタスク', createdat: '11/28' },
    { id: 7, title: '12/1のタスク', createdat: '11/30' },
    { id: 8, title: '12/2のタスク', createdat: '11/29' },
    { id: 9, title: '12/3のタスク', createdat: '11/28' },
  ];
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
          {MEMO_LIST.map((memo) => (
            <li key={memo.id} className={styles.memo}>
              <p className={styles.memoTitle}>{memo.title}</p>
              <span className={styles.createdat}>{memo.createdat}</span>
            </li>
          ))}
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
