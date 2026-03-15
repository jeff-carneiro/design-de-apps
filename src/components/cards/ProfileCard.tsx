/**
 * ProfileCard — card para exibir dados do usuário (foto, nome, e-mail)
 * Usado na página de perfil e em resumos de usuário.
 */

import React from 'react';

interface ProfileCardProps {
  photoURL: string | null;
  displayName: string | null;
  email: string | null;
  className?: string;
  children?: React.ReactNode;
}

export function ProfileCard({
  photoURL,
  displayName,
  email,
  className = '',
  children,
}: ProfileCardProps) {
  return (
    <div
      className={`
        rounded-2xl border border-[var(--color-border)]
        bg-[var(--color-surface)] glass-panel
        p-8 shadow-card
        transition-all duration-200
        hover:shadow-card-hover hover:border-[var(--color-primary)]/30
        ${className}
      `}
    >
      <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left gap-6">
        <div className="flex-shrink-0">
          {photoURL ? (
            <img
              src={photoURL}
              alt="Foto de perfil"
              className="w-24 h-24 rounded-full object-cover ring-2 ring-[var(--color-primary)]/50"
            />
          ) : (
            <div
              className="w-24 h-24 rounded-full bg-[var(--color-primary)]/20 flex items-center justify-center text-[var(--color-primary)] text-2xl font-bold font-ufpe"
              aria-hidden
            >
              {(displayName || email || '?').charAt(0).toUpperCase()}
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-xl font-ufpe font-bold text-[var(--color-text-primary)] mb-1">
            {displayName || 'Sem nome'}
          </h2>
          <p className="text-sm text-[var(--color-text-secondary)]">
            {email || '—'}
          </p>
          {children ? <div className="mt-4">{children}</div> : null}
        </div>
      </div>
    </div>
  );
}
