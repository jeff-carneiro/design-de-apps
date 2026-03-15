/**
 * SearchField — campo de busca com ícone
 * Para barras de pesquisa e filtros.
 */

import React from 'react';

interface SearchFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  className?: string;
}

export function SearchField({
  value,
  onChange,
  placeholder = 'Buscar...',
  className = '',
}: SearchFieldProps) {
  return (
    <div
      className={`
        flex items-center gap-3
        px-4 py-3 rounded-xl
        bg-[var(--color-surface)] border border-[var(--color-border)]
        focus-within:ring-2 focus-within:ring-[var(--color-primary)] focus-within:border-transparent
        transition-all duration-200
        ${className}
      `}
    >
      <svg
        className="w-5 h-5 text-[var(--color-text-tertiary)] flex-shrink-0"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      <input
        type="search"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="flex-1 min-w-0 bg-transparent border-0 text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] focus:outline-none focus:ring-0"
        aria-label="Buscar"
      />
    </div>
  );
}
