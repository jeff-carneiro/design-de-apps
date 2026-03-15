/**
 * DropdownMenu — menu suspenso reutilizável
 * Usado dentro do ProfileMenu e em outros contextos.
 */

import React, { useEffect, useRef, useState } from 'react';

interface DropdownMenuProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
  align?: 'left' | 'right';
  className?: string;
}

export function DropdownMenu({
  trigger,
  children,
  align = 'right',
  className = '',
}: DropdownMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={`relative inline-block ${className}`} ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2 rounded-lg"
        aria-expanded={open}
        aria-haspopup="true"
      >
        {trigger}
      </button>
      {open ? (
        <div
          className={`
            absolute z-50 mt-2 min-w-[200px]
            rounded-xl border border-[var(--color-border)]
            bg-[var(--color-surface)] glass-panel shadow-glass
            py-2
            transition-all duration-200
            ${align === 'right' ? 'right-0' : 'left-0'}
          `}
          role="menu"
        >
          {children}
        </div>
      ) : null}
    </div>
  );
}
