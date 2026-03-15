/**
 * ProfileMenu — menu de perfil com opções (ver perfil, sair)
 * Abre ao clicar no avatar na TopNavBar.
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { DropdownMenu } from './DropdownMenu';

interface ProfileMenuProps {
  userPhotoURL: string | null;
  userDisplayName: string | null;
  onSignOut: () => Promise<void>;
}

export function ProfileMenu({
  userPhotoURL,
  userDisplayName,
  onSignOut,
}: ProfileMenuProps) {
  const navigate = useNavigate();

  const handleProfile = () => {
    navigate('/perfil');
  };

  return (
    <DropdownMenu
      trigger={
        <span className="flex items-center justify-center w-10 h-10 rounded-full overflow-hidden border-2 border-[var(--color-border)] hover:border-[var(--color-primary)] transition-colors duration-200 cursor-pointer">
          {userPhotoURL ? (
            <img
              src={userPhotoURL}
              alt={userDisplayName || 'Perfil'}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="w-full h-full bg-[var(--color-primary)]/30 flex items-center justify-center text-[var(--color-primary)] font-bold font-ufpe">
              {(userDisplayName || '?').charAt(0).toUpperCase()}
            </span>
          )}
        </span>
      }
      align="right"
    >
      <div className="px-3 py-2 border-b border-[var(--color-border)]">
        <p className="text-sm font-medium text-[var(--color-text-primary)] truncate">
          {userDisplayName || 'Usuário'}
        </p>
        <p className="text-xs text-[var(--color-text-tertiary)]">Conta institucional</p>
      </div>
      <div className="py-1">
        <button
          type="button"
          onClick={handleProfile}
          className="w-full px-4 py-2 text-left text-sm text-[var(--color-text-primary)] hover:bg-[var(--color-primary-light)] transition-colors duration-150 rounded-lg mx-1"
        >
          Ver perfil
        </button>
        <button
          type="button"
          onClick={() => onSignOut()}
          className="w-full px-4 py-2 text-left text-sm text-[var(--color-primary)] hover:bg-[var(--color-primary-light)] transition-colors duration-150 rounded-lg mx-1"
        >
          Sair
        </button>
      </div>
    </DropdownMenu>
  );
}
