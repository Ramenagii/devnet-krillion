// src/components/ui/Input.tsx
import React, { useId } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  mono?: boolean;
}

export function Input({ label, error, mono = false, className, id, ...props }: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="font-label-sm text-[10px] text-[#938ea0] uppercase tracking-widest block mb-1.5">
          {label}
        </label>
      )}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={twMerge(
          clsx(
            'w-full bg-[#080B24]/75 border border-[#704DE2]/30 rounded-lg px-4 py-3 text-[#F7F8FF] placeholder:text-[#B7C0D9] focus:outline-none focus:border-[#74DDF4] focus:ring-2 focus:ring-[#74DDF4]/30 transition-all duration-200',
            mono && 'font-mono tracking-widest uppercase',
            error && 'border-[#E5484D] focus:border-[#E5484D] focus:ring-[#E5484D]/30',
            className
          )
        )}
        {...props}
      />
      {error && <p id={errorId} role="alert" className="text-[#E5484D] text-xs mt-1 font-body-sm">{error}</p>}
    </div>
  );
}