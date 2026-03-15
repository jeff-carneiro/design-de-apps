/**
 * LoadingState — indicador de carregamento
 * Spinner centralizado ou em linha, reutilizável.
 */

import React from 'react';

interface LoadingStateProps {
  message?: string;
  className?: string;
}

export function LoadingState({ message, className = '' }: LoadingStateProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-4 py-12 ${className}`}
      role="status"
      aria-label={message || 'Carregando'}
    >
      <span className="inline-block h-10 w-10 animate-spin rounded-full border-2 border-[var(--color-primary)] border-t-transparent" />
      {message ? (
        <p className="text-sm text-[var(--color-text-secondary)]">{message}</p>
      ) : null}
    </div>
  );
}
