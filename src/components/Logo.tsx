/**
 * Logo — espaço reservado para o logo da UFPE
 * Quando o arquivo do logo estiver disponível, substitua o placeholder.
 */

import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizeMap = {
  sm: 'h-8 w-auto',
  md: 'h-10 w-auto',
  lg: 'h-14 w-auto',
};

export function Logo({ className = '', size = 'md' }: LogoProps) {
  return (
    <div
      className={`
        flex items-center justify-center
        rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)]
        text-[var(--color-primary)] font-ufpe font-bold
        transition-all duration-200
        ${sizeMap[size]} ${className}
      `}
      title="Universidade Federal de Pernambuco"
    >
      {/* Placeholder: substituir por <img src="/logo-ufpe.svg" alt="UFPE" /> quando disponível */}
      <span className="text-sm sm:text-base md:text-lg tracking-tight">UFPE</span>
    </div>
  );
}
