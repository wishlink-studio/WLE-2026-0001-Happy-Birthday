'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const PARTICLES = [
  { id: 1, left: '5%', size: 15, delay: 0, dur: 11, symbol: '♥', tone: 'text-rose-300/30' },
  { id: 2, left: '14%', size: 10, delay: 1.4, dur: 13, symbol: '✦', tone: 'text-amber-200/35' },
  { id: 3, left: '24%', size: 18, delay: 0.6, dur: 12, symbol: '♥', tone: 'text-pink-300/25' },
  { id: 4, left: '36%', size: 12, delay: 2.5, dur: 14, symbol: '✧', tone: 'text-rose-200/35' },
  { id: 5, left: '49%', size: 16, delay: 1.0, dur: 10.5, symbol: '♥', tone: 'text-amber-300/25' },
  { id: 6, left: '61%', size: 11, delay: 3.2, dur: 12.5, symbol: '✦', tone: 'text-pink-200/35' },
  { id: 7, left: '73%', size: 19, delay: 0.3, dur: 11.5, symbol: '♥', tone: 'text-rose-300/30' },
  { id: 8, left: '84%', size: 13, delay: 2.1, dur: 13.5, symbol: '✧', tone: 'text-amber-200/30' },
  { id: 9, left: '93%', size: 14, delay: 1.7, dur: 12, symbol: '✦', tone: 'text-rose-200/30' },
];

export function RoseGoldParticles() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Soft ambient midnight velvet spotlights */}
      <div className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-rose-500/10 blur-[110px]" />
      <div className="absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-amber-400/10 blur-[120px]" />
      <div className="absolute bottom-10 left-1/3 h-72 w-72 rounded-full bg-fuchsia-600/10 blur-[120px]" />

      {mounted &&
        PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            initial={{ y: '106vh', opacity: 0, scale: 0.7 }}
            animate={{
              y: '-10vh',
              opacity: [0, 0.8, 0.75, 0],
              x: [0, 18, -16, 8, 0],
              scale: [0.8, 1.15, 0.9, 1.05],
            }}
            transition={{
              duration: p.dur,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ left: p.left, fontSize: `${p.size}px` }}
            className={`absolute select-none ${p.tone}`}
          >
            {p.symbol}
          </motion.span>
        ))}
    </div>
  );
}
