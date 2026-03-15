/**
 * ButtonGhost — botão sem borda, apenas texto
 * Uso: ações terciárias (links de ação, "sair" no menu).
 */

import React from 'react';

interface ButtonGhostProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
}

export function ButtonGhost({
  children,
  className = '',
  ...rest
}: ButtonGhostProps) {
  return (
    <button
      type="button"
      className={`
        inline-flex items-center justify-center gap-2
        px-4 py-2 rounded-lg
        text-[var(--color-text-primary)] font-ufpe font-medium
        transition-all duration-200 ease-out
        hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary)]
        focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2
        active:scale-[0.98]
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
      {...rest}
    />
  );
}
