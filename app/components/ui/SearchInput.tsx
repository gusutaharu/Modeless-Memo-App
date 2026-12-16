'use client';

import { Search, X } from 'lucide-react';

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
  placeholder = 'タイトル・内容で検索...',
}: SearchInputProps) {
  return (
    <div>
      <Search size={16} aria-hidden="true" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="メモを検索"
      />
      {value && (
        <button type="button" aria-label="検索をクリア" onClick={onClear}>
          <X size={14} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
