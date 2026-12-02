// src/components/ui/DepthMeter.tsx
import { motion } from 'framer-motion';
import { getDepthZone } from '@/lib/game/engine';

interface DepthMeterProps {
  depth: number;
  maxDepth?: number;
  horizontal?: boolean;
}

export function DepthMeter({ depth, maxDepth = 8400, horizontal = false }: DepthMeterProps) {
  const zone = getDepthZone(depth);
  const percentage = Math.min(100, (depth / maxDepth) * 100);

  if (horizontal) {
    return (
      <div className="w-full">
        <div className="flex justify-between items-center mb-1">
          <span className="font-mono text-xs text-[#B7C0D9] uppercase tracking-widest">DEPTH</span>
          <span className="font-mono text-sm font-bold" style={{ color: zone.color }}>
            {depth}m
          </span>
        </div>
        <div className="w-full h-2 bg-[#704DE2]/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: `linear-gradient(90deg, ${zone.color}, ${zone.color}80)` }}
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
          />
        </div>
        <div className="mt-1 text-center">
          <span className="font-orbitron text-[10px] font-bold tracking-wider uppercase" style={{ color: zone.color }}>
            {zone.label}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <span className="font-mono text-xs text-[#B7C0D9] uppercase tracking-widest">DEPTH</span>
      <div className="relative w-3 h-48 bg-[#704DE2]/10 rounded-full overflow-hidden">
        <motion.div
          className="absolute bottom-0 w-full rounded-full"
          style={{ background: `linear-gradient(180deg, ${zone.color}, ${zone.color}60)` }}
          initial={{ height: 0 }}
          animate={{ height: `${percentage}%` }}
          transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        />
      </div>
      <motion.span
        className="font-mono text-2xl font-bold"
        style={{ color: zone.color }}
        key={depth}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {depth}m
      </motion.span>
      <span className="font-orbitron text-[10px] font-bold tracking-wider uppercase" style={{ color: zone.color }}>
        {zone.label}
      </span>
    </div>
  );
}