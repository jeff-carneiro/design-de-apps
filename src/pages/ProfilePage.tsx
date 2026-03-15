/**
 * ProfilePage — página de perfil do usuário
 * Exibe dados obtidos via Google OAuth: foto, nome e e-mail institucional.
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { TopNavBar } from '../components/navigation';
import { ProfileCard } from '../components/cards';
import { ButtonSecondary } from '../components/buttons';
import { useAuth } from '../contexts/AuthContext';

export function ProfilePage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  if (!user) {
    return null; // Ou redirecionar para login; o layout protegido já garante que user existe
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-background)]">
      <TopNavBar />

      <main className="flex-1 max-w-2xl w-full mx-auto px-6 py-12">
        <div className="mb-8">
          <h1 className="text-2xl font-ufpe font-bold text-[var(--color-text-primary)]">
            Meu perfil
          </h1>
          <p className="text-[var(--color-text-secondary)] text-sm mt-1">
            Dados da sua conta institucional
          </p>
        </div>

        <ProfileCard
          photoURL={user.photoURL}
          displayName={user.displayName}
          email={user.email}
        >
          <ButtonSecondary onClick={() => navigate('/')}>
            Voltar ao início
          </ButtonSecondary>
        </ProfileCard>

        {/* Separador em bordeaux */}
        <div className="mt-12 h-px w-full max-w-xs bg-gradient-to-r from-transparent via-[var(--color-primary)] to-transparent opacity-50" />
      </main>
    </div>
  );
}
