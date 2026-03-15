/**
 * EmptyState — estado vazio elegante
 * Para listas vazias, dashboard sem conteúdo, etc.
 */

import React from 'react';

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  title,
  description,
  icon,
  action,
  className = '',
}: EmptyStateProps) {
  return (
    <div
      className={`
        flex flex-col items-center justify-center
        py-16 px-6 text-center
        rounded-2xl border border-[var(--color-border)] border-dashed
        bg-[var(--color-surface)]/50
        ${className}
      `}
    >
      {icon ? (
        <div className="mb-4 text-[var(--color-text-tertiary)]">{icon}</div>
      ) : (
        <div
          className="w-16 h-16 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center mb-4"
          aria-hidden
        >
          <svg
            className="w-8 h-8 text-[var(--color-primary)]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
          </svg>
        </div>
      )}
      <h3 className="text-lg font-ufpe font-semibold text-[var(--color-text-primary)] mb-2">
        {title}
      </h3>
      {description ? (
        <p className="text-sm text-[var(--color-text-secondary)] max-w-sm mb-6">
          {description}
        </p>
      ) : null}
      {action ? <div>{action}</div> : null}
    </div>
  );
}
