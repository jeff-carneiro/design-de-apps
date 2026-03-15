/**
 * TextField — campo de texto com label e estado de erro
 * Reutilizável em formulários.
 */

import React from 'react';

interface TextFieldProps {
  label?: string;
  name?: string;
  type?: 'text' | 'email' | 'password';
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  className?: string;
  autoComplete?: string;
}

export function TextField({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  disabled = false,
  className = '',
  autoComplete,
}: TextFieldProps) {
  const id = name ? `input-${name}` : undefined;
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label ? (
        <label
          htmlFor={id}
          className="text-sm font-medium text-[var(--color-text-secondary)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        autoComplete={autoComplete}
        className={`
          w-full px-4 py-3 rounded-xl
          bg-[var(--color-background)] border
          text-[var(--color-text-primary)]
          placeholder:text-[var(--color-text-tertiary)]
          transition-all duration-200
          focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent
          disabled:opacity-50 disabled:cursor-not-allowed
          ${error
            ? 'border-red-500 focus:ring-red-500'
            : 'border-[var(--color-border)]'
          }
        `}
      />
      {error ? (
        <p className="text-sm text-red-500" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
