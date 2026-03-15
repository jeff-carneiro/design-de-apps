/**
 * SuccessMessage — feedback de sucesso
 * Para confirmações e ações concluídas.
 */

import React from 'react';

interface SuccessMessageProps {
  message: string;
  className?: string;
}

export function SuccessMessage({ message, className = '' }: SuccessMessageProps) {
  return (
    <div
      role="status"
      className={`
        flex items-center gap-3
        p-4 rounded-xl
        bg-emerald-500/10 border border-emerald-500/30
        text-emerald-700 dark:text-emerald-400
        ${className}
      `}
    >
      <svg
        className="w-5 h-5 flex-shrink-0"
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
      </svg>
      <p className="text-sm font-medium">{message}</p>
    </div>
  );
}
