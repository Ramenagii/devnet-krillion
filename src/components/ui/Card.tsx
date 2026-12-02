// src/components/ui/Card.tsx
import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
  elevated?: boolean;
}

export function Card({ children, className, glow = false, elevated = false }: CardProps) {
  return (
    <div
      className={twMerge(
        clsx(
          'bg-[#17133B] rounded-2xl p-5 border border-[#704DE2]/30 backdrop-blur-xl',
          glow && 'shadow-[0_0_24px_rgba(112,77,226,0.3)]',
          elevated && 'bg-[#201A4E]/90 shadow-[0_0_32px_0_rgba(116,221,244,0.25),0_16px_40px_-8px_rgba(8,11,36,0.9)]',
          className
        )
      )}
    >
      {children}
    </div>
  );
}