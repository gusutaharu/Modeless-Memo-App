import { useEffect, useRef, useState } from 'react';

import { MemoRecord } from '@/lib/db';

import styles from './MemoEditor.module.scss';

type MemoEditorProps = {
  memo: MemoRecord | null;
  onSave: (
    id: string,
    patch: Partial<Pick<MemoRecord, 'title' | 'content'>>,
  ) => Promise<void> | void;
};

export function MemoEditor({ memo, onSave }: MemoEditorProps) {
  if (!memo) {
    return (
      <div className={styles.emptyMemo}>
        <h1>メモがありません。</h1>
      </div>
    );
  }
  return <MemoEditorForm key={memo.id} memo={memo} onSave={onSave} />;
}

function MemoEditorForm({
  memo,
  onSave,
}: {
  memo: MemoRecord;
  onSave: MemoEditorProps['onSave'];
}) {
  const [title, setTitle] = useState(memo.title);
  const [content, setContent] = useState(memo.content);
  const timerRef = useRef<number | null>(null);

  const scheduleSave = (nextTitle: string, nextContent: string) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      void onSave(memo.id, { title: nextTitle, content: nextContent });
    }, 300);
  };

  const flushSave = (nextTitle: string, nextContent: string) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    void onSave(memo.id, { title: nextTitle, content: nextContent });
  };

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleTitleChange = (value: string) => {
    setTitle(value);
    scheduleSave(value, content);
  };

  const handleContentChange = (value: string) => {
    setContent(value);
    scheduleSave(title, value);
  };

  return (
    <div className={styles.container}>
      <p className={styles.date}>
        {new Date(memo?.updatedAt).toLocaleString('ja-jp', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
        })}
      </p>

      <div className={styles.editArea}>
        <textarea
          maxLength={100}
          rows={1}
          className={styles.title}
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          onBlur={() => flushSave(title, content)}
        />
        <textarea
          value={content}
          className={styles.content}
          onChange={(e) => handleContentChange(e.target.value)}
          onBlur={() => flushSave(title, content)}
        ></textarea>
      </div>
    </div>
  );
}
