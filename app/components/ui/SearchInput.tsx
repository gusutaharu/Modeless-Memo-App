'use client';

import { Search, X } from 'lucide-react';

import styles from './SearchInput.module.scss';

type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
  placeholder?: string;
};

export function SearchInput({
  value,
  onChange,
  onClear,
  placeholder = 'タイトル・内容で検索',
}: SearchInputProps) {
  return (
    <div className={styles.search}>
      <Search aria-hidden="true" className={styles.searchIcon} />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="メモを検索"
        className={styles.input}
      />
      {value && (
        <button
          className={styles.clearButton}
          type="button"
          aria-label="検索をクリア"
          onClick={onClear}
        >
          <X size={14} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
