import type { ReactNode } from 'react';

type CardProps = {
  children: ReactNode;
  className?: string;
};

export const Card = ({ children, className = '' }: CardProps) => (
  <div
    className={`rounded-card border border-outline-variant/30 bg-surface-container-lowest p-4 shadow-[0_4px_20px_rgba(107,142,81,0.06)] ${className}`}
  >
    {children}
  </div>
);
