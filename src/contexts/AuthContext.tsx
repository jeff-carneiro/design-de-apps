/**
 * AuthContext — estado global de autenticação
 * Controla login com Google, restrição por domínio @ufpe.br e dados do usuário.
 */

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  User,
  signInWithPopup,
  signOut as firebaseSignOut,
  onAuthStateChanged,
} from 'firebase/auth';
import { auth, googleProvider } from '../config/firebase';
import { isAllowedEmail } from '../utils/constants';

export type AuthError = 'restricted_domain' | 'popup_closed' | 'network' | string;

interface AuthState {
  user: User | null;
  loading: boolean;
  error: AuthError | null;
  isAllowed: boolean;
}

interface AuthContextValue extends AuthState {
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  clearError: () => void;
}

const initialState: AuthState = {
  user: null,
  loading: true,
  error: null,
  isAllowed: false,
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>(initialState);

  const clearError = useCallback(() => {
    setState((prev) => ({ ...prev, error: null }));
  }, []);

  const signInWithGoogle = useCallback(async () => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const email = result.user?.email ?? null;
      if (!isAllowedEmail(email)) {
        await firebaseSignOut(auth);
        setState((prev) => ({
          ...prev,
          user: null,
          loading: false,
          error: 'restricted_domain',
          isAllowed: false,
        }));
        return;
      }
      setState((prev) => ({
        ...prev,
        user: result.user,
        loading: false,
        error: null,
        isAllowed: true,
      }));
    } catch (err: unknown) {
      const message = err && typeof err === 'object' && 'code' in err ? String((err as { code: string }).code) : 'unknown';
      const errorType: AuthError =
        message.includes('popup') ? 'popup_closed'
        : message.includes('network') ? 'network'
        : message;
      setState((prev) => ({
        ...prev,
        loading: false,
        error: errorType,
      }));
    }
  }, []);

  const signOut = useCallback(async () => {
    setState((prev) => ({ ...prev, loading: true }));
    try {
      await firebaseSignOut(auth);
      setState({ user: null, loading: false, error: null, isAllowed: false });
    } catch {
      setState((prev) => ({ ...prev, loading: false }));
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        setState({ user: null, loading: false, error: null, isAllowed: false });
        return;
      }
      const allowed = isAllowedEmail(user.email ?? null);
      setState((prev) => ({
        ...prev,
        user,
        loading: false,
        isAllowed: allowed,
        error: allowed ? null : prev.error,
      }));
    });
    return () => unsubscribe();
  }, []);

  const value: AuthContextValue = {
    ...state,
    signInWithGoogle,
    signOut,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth deve ser usado dentro de AuthProvider');
  return ctx;
}
