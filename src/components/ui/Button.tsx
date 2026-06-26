import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'danger';
  children: ReactNode;
};

const variantClass: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: 'bg-primary text-on-primary',
  secondary: 'bg-surface-container text-text-main border border-outline-variant',
  danger: 'bg-error-container text-error border border-error/20',
};

export const Button = ({
  variant = 'primary',
  className = '',
  children,
  ...props
}: ButtonProps) => (
  <button
    type="button"
    className={`flex h-12 w-full items-center justify-center rounded-2xl font-semibold transition-opacity disabled:cursor-not-allowed disabled:opacity-50 ${variantClass[variant]} ${className}`}
    {...props}
  >
    {children}
  </button>
);
