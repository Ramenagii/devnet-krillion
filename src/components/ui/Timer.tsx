import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface TimerProps {
  endsAt: number | null;
  onExpire?: () => void;
  compact?: boolean;
}

export function Timer({ endsAt, onExpire, compact = false }: TimerProps) {
  const [remaining, setRemaining] = useState(() =>
    endsAt ? Math.max(0, Math.ceil((endsAt - Date.now()) / 1000)) : 0
  );
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;

  useEffect(() => {
    if (!endsAt) return;
    const update = () => {
      const diff = Math.max(0, endsAt - Date.now());
      setRemaining(Math.ceil(diff / 1000));
      return diff <= 0;
    };
    if (update()) {
      onExpireRef.current?.();
      return;
    }
    const interval = setInterval(() => {
      if (update()) {
        clearInterval(interval);
        onExpireRef.current?.();
      }
    }, 100);
    return () => clearInterval(interval);
  }, [endsAt]);

  const isWarning = remaining <= 5;
  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;

  return (
    <motion.div
      role="timer"
      aria-label={`Time remaining: ${mins} minutes ${secs} seconds`}
      aria-live={isWarning ? 'polite' : 'off'}
      aria-atomic="true"
      className={`font-mono ${compact ? 'text-base sm:text-lg' : 'text-4xl'} font-bold tracking-wider tabular-nums ${isWarning ? 'text-[#f87171]' : 'text-[#74DDF4]'}`}
      animate={isWarning ? { scale: [1, 1.05, 1] } : { scale: 1 }}
      transition={{ duration: 0.5, repeat: isWarning ? Infinity : 0 }}
    >
      {mins}:{secs.toString().padStart(2, '0')}
    </motion.div>
  );
}
