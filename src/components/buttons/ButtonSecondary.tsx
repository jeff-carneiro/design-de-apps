/**
 * ButtonSecondary — botão com borda bordeaux e fundo transparente
 * Uso: ações secundárias (cancelar, alternar tema).
 */

import React from 'react';

interface ButtonSecondaryProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
}

export function ButtonSecondary({
  children,
  className = '',
  ...rest
}: ButtonSecondaryProps) {
  return (
    <button
      type="button"
      className={`
        inline-flex items-center justify-center gap-2
        px-6 py-3 rounded-xl
        border-2 border-[var(--color-primary)] text-[var(--color-primary)]
        bg-transparent font-ufpe font-semibold
        transition-all duration-200 ease-out
        hover:bg-[var(--color-primary-light)]
        focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2
        active:scale-[0.98]
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
      {...rest}
    >
      {children}
    </button>
  );
}
