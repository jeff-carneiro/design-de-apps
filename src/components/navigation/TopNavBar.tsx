/**
 * TopNavBar — barra superior com logo UFPE e avatar do usuário
 * Inclui alternância de tema e menu de perfil.
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Logo } from '../Logo';
import { ProfileMenu } from './ProfileMenu';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../hooks/useTheme';

export function TopNavBar() {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const goHome = () => navigate('/');

  return (
    <header
      className="
        sticky top-0 z-40
        flex items-center justify-between
        h-16 px-4 sm:px-6 md:px-8
        border-b border-[var(--color-border)]
        bg-[var(--color-surface)]/80 glass-panel
        transition-all duration-200
      "
    >
      <button
        type="button"
        onClick={goHome}
        className="flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2 rounded-lg transition-opacity hover:opacity-90"
      >
        <Logo size="md" />
        <span className="hidden sm:inline text-lg font-ufpe font-semibold text-[var(--color-text-primary)]">
          Plataforma
        </span>
      </button>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={toggleTheme}
          className="p-2 rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] hover:bg-[var(--color-primary-light)] transition-all duration-200"
          title={theme === 'dark' ? 'Modo claro' : 'Modo escuro'}
          aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
        >
          {theme === 'dark' ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          )}
        </button>
        {user ? (
          <ProfileMenu
            userPhotoURL={user.photoURL}
            userDisplayName={user.displayName}
            onSignOut={signOut}
          />
        ) : null}
      </div>
    </header>
  );
}
