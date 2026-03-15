/**
 * Hook useTheme — controle de tema claro/escuro
 * Respeita a preferência do sistema (padrão) e permite alternância manual.
 */

import { useEffect, useState } from 'react';

export type Theme = 'dark' | 'light';

/** Verifica se o sistema prefere tema escuro */
function getSystemPreference(): boolean {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

/** Lê o tema salvo no localStorage ou retorna null para usar o do sistema */
function getStoredTheme(): Theme | null {
  if (typeof window === 'undefined') return null;
  const stored = localStorage.getItem('ufpe-theme');
  if (stored === 'dark' || stored === 'light') return stored;
  return null;
}

/** Aplica a classe no document e salva a preferência */
function applyTheme(theme: Theme) {
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.classList.toggle('dark', theme === 'dark');
  localStorage.setItem('ufpe-theme', theme);
}

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(() => {
    const stored = getStoredTheme();
    if (stored) return stored;
    return getSystemPreference() ? 'dark' : 'light';
  });

  useEffect(() => {
    const stored = getStoredTheme();
    const initial = stored ?? (getSystemPreference() ? 'dark' : 'light');
    setThemeState(initial);
    applyTheme(initial);
  }, []);

  const setTheme = (next: Theme) => {
    setThemeState(next);
    applyTheme(next);
  };

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
  };

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      if (getStoredTheme() === null) {
        const next = media.matches ? 'dark' : 'light';
        setThemeState(next);
        applyTheme(next);
      }
    };
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  return { theme, setTheme, toggleTheme };
}
