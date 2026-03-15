/**
 * LoginPage — tela de login com Google OAuth
 * Restringe acesso a contas @ufpe.br e exibe mensagem de erro quando o domínio não é permitido.
 */

import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Logo } from '../components/Logo';
import { ButtonPrimary } from '../components/buttons';
import { ErrorMessage } from '../components/feedback';
import { useAuth } from '../contexts/AuthContext';
import { RESTRICTED_ACCESS_MESSAGE } from '../utils/constants';

export function LoginPage() {
  const navigate = useNavigate();
  const { user, isAllowed, loading, error, signInWithGoogle, clearError } = useAuth();

  // Redireciona para a tela principal após login bem-sucedido
  useEffect(() => {
    if (user && isAllowed) {
      navigate('/', { replace: true });
    }
  }, [user, isAllowed, navigate]);

  const handleLogin = () => {
    clearError();
    signInWithGoogle();
  };

  const errorMessage =
    error === 'restricted_domain'
      ? RESTRICTED_ACCESS_MESSAGE
      : error === 'popup_closed'
        ? 'Login cancelado. Tente novamente.'
        : error === 'network'
          ? 'Erro de conexão. Verifique sua internet.'
          : error
            ? 'Não foi possível entrar. Tente novamente.'
            : null;

  return (
    <div
      className="
        min-h-screen flex flex-col items-center justify-center
        px-6 py-12
        bg-[var(--color-background)]
      "
    >
      {/* Linha decorativa sutil em bordeaux */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[var(--color-primary)] to-transparent opacity-60" />

      <div className="w-full max-w-md flex flex-col items-center">
        {/* Espaço reservado para o logo UFPE */}
        <div className="mb-10">
          <Logo size="lg" className="cursor-default" />
        </div>

        <h1 className="text-2xl sm:text-3xl font-ufpe font-bold text-[var(--color-text-primary)] text-center mb-2">
          Plataforma UFPE
        </h1>
        <p className="text-[var(--color-text-secondary)] text-center mb-10 max-w-sm">
          Acesso restrito à comunidade institucional. Entre com sua conta @ufpe.br.
        </p>

        {errorMessage ? (
          <div className="w-full mb-6">
            <ErrorMessage message={errorMessage} onDismiss={clearError} />
          </div>
        ) : null}

        <ButtonPrimary
          onClick={handleLogin}
          isLoading={loading}
          className="w-full sm:w-auto min-w-[220px]"
        >
          {loading ? (
            'Entrando...'
          ) : (
            <>
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Entrar com Google
            </>
          )}
        </ButtonPrimary>
      </div>

      {/* Elemento gráfico sutil — linha geométrica */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-32 h-px bg-[var(--color-border)]" />
    </div>
  );
}
