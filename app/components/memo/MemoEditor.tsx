import styles from './MemoEditor.module.scss';

export function MemoEditor() {
  const SELCTED_MEMO = {
    id: 1,
    title: '12/2のタスク',
    content: '選択したメモの内容を表示',
    createdat: '2026年11月30日',
  };
  return (
    <div className={styles.container}>
      <p className={styles.date}>{SELCTED_MEMO.createdat}</p>

      <div className={styles.editArea}>
        <textarea
          maxLength={100}
          rows={1}
          className={styles.title}
          defaultValue={SELCTED_MEMO.title}
        />
        <textarea
          className={styles.content}
          defaultValue={SELCTED_MEMO.content}
        ></textarea>
      </div>
    </div>
  );
}
