/**
 * ContentCard — card genérico para conteúdo
 * Pode conter título, descrição e qualquer conteúdo filho.
 */

import React from 'react';

interface ContentCardProps {
  title?: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
}

export function ContentCard({
  title,
  description,
  children,
  className = '',
}: ContentCardProps) {
  return (
    <div
      className={`
        rounded-2xl border border-[var(--color-border)]
        bg-[var(--color-surface)] glass-panel
        p-6 shadow-card
        transition-all duration-200
        hover:shadow-card-hover
        ${className}
      `}
    >
      {title ? (
        <h3 className="text-lg font-ufpe font-semibold text-[var(--color-text-primary)] mb-2">
          {title}
        </h3>
      ) : null}
      {description ? (
        <p className="text-sm text-[var(--color-text-secondary)] mb-4">
          {description}
        </p>
      ) : null}
      {children}
    </div>
  );
}
