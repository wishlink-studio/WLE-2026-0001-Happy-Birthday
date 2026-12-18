'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '@/config/birthday.config';

interface EnvelopeIntroProps {
  isOpen: boolean;
  onUnveil: () => void;
}

export function EnvelopeIntro({ isOpen, onUnveil }: EnvelopeIntroProps) {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);

    const palette = ['#f7d6d0', '#e5a49b', '#f6e0b5', '#f472b6', '#ffffff'];
    confetti({ particleCount: 90, spread: 95, origin: { y: 0.55 }, colors: palette });
    setTimeout(() => {
      confetti({ particleCount: 55, angle: 60, spread: 70, origin: { x: 0.1, y: 0.6 }, colors: palette });
      confetti({ particleCount: 55, angle: 120, spread: 70, origin: { x: 0.9, y: 0.6 }, colors: palette });
    }, 220);

    setTimeout(() => {
      onUnveil();
    }, 480);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="velvet-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.08, filter: 'blur(12px)' }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#07030c] px-5 text-center"
        >
          {/* Blurred Real Hero Background Ambience */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={BIRTHDAY_CONFIG.party.venueImageUrl}
              alt=""
              className="h-full w-full scale-110 object-cover opacity-25 blur-md"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(42,14,48,0.65)_0%,rgba(8,3,14,0.95)_75%)]" />
          </div>

          {/* Double Rose-Gold Luxury Frame */}
          <div className="pointer-events-none absolute inset-4 rounded-[2rem] border border-rose-300/25 sm:inset-7" />
          <div className="pointer-events-none absolute inset-6 rounded-[1.5rem] border border-amber-200/12 sm:inset-9" />

          {/* 3D Velvet Envelope Card */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.94 }}
            animate={opening ? { scale: 1.06, y: -12, opacity: 0.85 } : { opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="velvet-card relative z-10 flex w-full max-w-sm flex-col items-center overflow-hidden rounded-[2.2rem] px-6 py-8 shadow-[0_30px_90px_rgba(0,0,0,0.9)]"
          >
            {/* Shimmer Sweep */}
            <div className="shimmer-sweep pointer-events-none absolute inset-0" />

            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/40 bg-amber-300/10 px-4 py-1 text-[10px] font-bold tracking-[0.24em] text-amber-200 uppercase">
              <Sparkles className="h-3 w-3" />
              {BIRTHDAY_CONFIG.intro.badgeEn}
            </span>

            {/* Real Portrait Medallion Peek */}
            <div className="relative mt-5 h-24 w-24">
              <span className="animate-spin-slow absolute -inset-1.5 rounded-full border border-dashed border-amber-200/60" />
              <div className="h-24 w-24 overflow-hidden rounded-full border-2 border-amber-100/80 shadow-xl shadow-rose-500/30">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={BIRTHDAY_CONFIG.avatarImageUrl}
                  alt={BIRTHDAY_CONFIG.nameEn}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <h1 className="font-myanmar mt-4 text-xl font-bold text-rosegold sm:text-2xl">
              {BIRTHDAY_CONFIG.intro.titleMy}
            </h1>
            <p className="font-editorial mt-1 text-2xl italic tracking-wide text-amber-50">
              {BIRTHDAY_CONFIG.nameEn}
            </p>
            <p className="font-myanmar text-xs text-rose-200/90">
              {BIRTHDAY_CONFIG.party.dateMy} • {BIRTHDAY_CONFIG.party.timeEn}
            </p>

            {/* Pulsing Rose-Gold Wax Seal Trigger */}
            <motion.button
              type="button"
              onClick={handleOpen}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              className="group relative mt-6 flex h-28 w-28 items-center justify-center rounded-full focus:outline-none"
              aria-label="Open birthday party invitation"
            >
              <span className="absolute inset-0 animate-ping rounded-full bg-rose-300/20" style={{ animationDuration: '2.2s' }} />
              <span className="animate-spin-slow absolute inset-0 rounded-full border border-amber-200/50" />
              <span className="relative flex h-22 w-22 flex-col items-center justify-center rounded-full border-2 border-amber-100/80 bg-gradient-to-br from-[#f2c4ba] via-[#b76e79] to-[#5e2138] shadow-[0_14px_40px_rgba(229,164,155,0.55)]">
                <span className="font-editorial text-2xl font-bold tracking-widest text-amber-50">
                  {BIRTHDAY_CONFIG.monogram}
                </span>
                <span className="mt-0.5 text-[9px] font-bold tracking-[0.22em] text-amber-100 uppercase">
                  OPEN
                </span>
              </span>
            </motion.button>

            <p className="font-myanmar mt-5 text-[11px] leading-relaxed text-rose-100/75">
              {BIRTHDAY_CONFIG.intro.subtitleMy}
            </p>

            <button
              type="button"
              onClick={handleOpen}
              className="mt-4 w-full rounded-full bg-gradient-to-r from-[#d48b84] via-[#f6e0b5] to-[#d48b84] px-6 py-3 text-xs font-extrabold text-[#1a0a16] shadow-xl shadow-rose-500/25 transition hover:brightness-110 active:scale-95"
            >
              {BIRTHDAY_CONFIG.intro.buttonMy} • {BIRTHDAY_CONFIG.intro.buttonEn}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
