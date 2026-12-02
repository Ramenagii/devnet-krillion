// src/components/ui/Button.tsx
import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export function Button({ variant = 'primary', size = 'md', className, children, ...props }: ButtonProps) {
  const base = 'font-orbitron font-bold tracking-wider uppercase transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0 focus-visible:ring-2 focus-visible:ring-[#74DDF4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080B24]';
  const variants = {
    primary: 'bg-[#704DE2] text-[#F7F8FF] shadow-[0_0_22px_rgba(112,77,226,0.6)] hover:shadow-[0_0_28px_rgba(116,221,244,0.6)] border border-transparent hover:border-[#74DDF4]',
    secondary: 'bg-[#74DDF4]/5 border-2 border-[#74DDF4] text-[#74DDF4] shadow-[0_0_15px_rgba(116,221,244,0.25)] hover:bg-[#74DDF4]/15',
    ghost: 'bg-transparent text-[#B7C0D9] hover:text-[#F7F8FF] hover:bg-[#17133B]/40',
  };
  const sizes = {
    sm: 'py-2 px-4 text-xs rounded-lg',
    md: 'py-3.5 px-6 text-sm rounded-xl',
    lg: 'py-4 px-8 text-base rounded-xl',
  };

  return (
    <button className={twMerge(clsx(base, variants[variant], sizes[size], className))} {...props}>
      {children}
    </button>
  );
}