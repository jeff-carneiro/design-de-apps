/**
 * DashboardCard — card para métricas e módulos do dashboard
 * Preparado para expansão futura (ícone, valor, tendência).
 */

import React from 'react';

interface DashboardCardProps {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
  className?: string;
}

export function DashboardCard({
  title,
  subtitle,
  children,
  className = '',
}: DashboardCardProps) {
  return (
    <div
      className={`
        rounded-2xl border border-[var(--color-border)]
        bg-[var(--color-surface)] glass-panel
        p-6 shadow-card
        transition-all duration-200
        hover:shadow-card-hover hover:border-[var(--color-border)]
        hover:-translate-y-0.5
        ${className}
      `}
    >
      <h3 className="text-lg font-ufpe font-semibold text-[var(--color-text-primary)] mb-1">
        {title}
      </h3>
      {subtitle ? (
        <p className="text-xs text-[var(--color-text-tertiary)] mb-4">
          {subtitle}
        </p>
      ) : null}
      {children}
    </div>
  );
}
