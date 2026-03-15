/**
 * ButtonPrimary — botão principal com fundo bordeaux (UFPE)
 * Uso: ações primárias (entrar, salvar, confirmar).
 */

import React from 'react';

interface ButtonPrimaryProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  isLoading?: boolean;
  className?: string;
}

export function ButtonPrimary({
  children,
  isLoading = false,
  className = '',
  disabled,
  ...rest
}: ButtonPrimaryProps) {
  return (
    <button
      type="button"
      className={`
        inline-flex items-center justify-center gap-2
        px-6 py-3 rounded-xl
        bg-[var(--color-primary)] text-white font-ufpe font-semibold
        transition-all duration-200 ease-out
        hover:bg-[var(--color-primary-hover)]
        hover:shadow-[var(--shadow-glow)]
        focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2
        focus:ring-offset-[var(--color-background)]
        active:scale-[0.98]
        disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none
        ${className}
      `}
      disabled={disabled || isLoading}
      {...rest}
    >
      {isLoading ? (
        <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
      ) : null}
      {children}
    </button>
  );
}
