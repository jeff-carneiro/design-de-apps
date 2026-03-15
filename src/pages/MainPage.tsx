/**
 * MainPage — tela principal após login
 * Interface minimalista com empty state, preparada para expansão futura.
 */

import React from 'react';
import { TopNavBar } from '../components/navigation';
import { EmptyState } from '../components/feedback';

export function MainPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-background)]">
      <TopNavBar />

      <main className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        {/* Área central com empty state elegante */}
        <EmptyState
          title="Bem-vindo à Plataforma UFPE"
          description="Esta área está preparada para novos módulos e funcionalidades. Use o menu acima para acessar seu perfil ou alternar o tema."
        />

        {/* Grid decorativo sutil — linhas geométricas */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-0 w-px h-32 bg-[var(--color-border)] opacity-30" />
          <div className="absolute top-1/3 right-0 w-24 h-px bg-[var(--color-primary)] opacity-20" />
          <div className="absolute bottom-1/4 right-1/4 w-px h-20 bg-[var(--color-border)] opacity-20" />
        </div>
      </main>
    </div>
  );
}
