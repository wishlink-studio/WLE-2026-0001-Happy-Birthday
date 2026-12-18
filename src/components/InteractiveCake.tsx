'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, Wind, RotateCcw } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '@/config/birthday.config';

const CANDLE_COUNT = 5;

export function InteractiveCake() {
  const [litCandles, setLitCandles] = useState<boolean[]>(Array(CANDLE_COUNT).fill(true));
  const [recentlyBlown, setRecentlyBlown] = useState<number[]>([]);
  const [allBlown, setAllBlown] = useState(false);

  const remaining = litCandles.filter(Boolean).length;

  const fireGrandCelebration = () => {
    const colors = ['#f7d6d0', '#e5a49b', '#f6e0b5', '#f472b6', '#fbbf24', '#ffffff'];
    confetti({ particleCount: 95, spread: 85, origin: { y: 0.6 }, colors });
    setTimeout(() => {
      confetti({ particleCount: 65, angle: 60, spread: 65, origin: { x: 0.08, y: 0.65 }, colors });
      confetti({ particleCount: 65, angle: 120, spread: 65, origin: { x: 0.92, y: 0.65 }, colors });
    }, 280);
    setTimeout(() => {
      confetti({ particleCount: 80, spread: 100, origin: { y: 0.45 }, colors });
    }, 620);
  };

  const blowCandle = (idx: number) => {
    if (!litCandles[idx]) return;
    const next = [...litCandles];
    next[idx] = false;
    setLitCandles(next);
    setRecentlyBlown((prev) => [...prev, idx]);

    confetti({
      particleCount: 16,
      spread: 42,
      origin: { y: 0.56 },
      colors: ['#f6e0b5', '#e5a49b', '#ffffff'],
    });

    if (next.every((c) => !c)) {
      setAllBlown(true);
      fireGrandCelebration();
    }
  };

  const blowAllCandles = () => {
    if (allBlown) return;
    setRecentlyBlown([0, 1, 2, 3, 4]);
    setLitCandles(Array(CANDLE_COUNT).fill(false));
    setAllBlown(true);
    fireGrandCelebration();
  };

  const relight = () => {
    setLitCandles(Array(CANDLE_COUNT).fill(true));
    setRecentlyBlown([]);
    setAllBlown(false);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65 }}
      className="velvet-card relative overflow-hidden rounded-[2rem] px-5 py-8 text-center sm:px-8 sm:py-10"
    >
      <span className="font-editorial text-xs font-semibold tracking-[0.28em] text-amber-200/90 uppercase">
        {BIRTHDAY_CONFIG.cake.eyebrowEn}
      </span>
      <h2 className="font-myanmar mt-2 text-xl font-bold text-rosegold sm:text-2xl">
        {BIRTHDAY_CONFIG.cake.titleMy}
      </h2>
      <p className="font-myanmar mt-1.5 text-xs text-rose-100/75">
        {remaining > 0
          ? `${BIRTHDAY_CONFIG.cake.instructionMy} (ကျန်ရှိသော ဖယောင်းတိုင်: ${remaining})`
          : 'ဖယောင်းတိုင်အားလုံး ငြှိမ်းပြီးပါပြီ — မွေးနေ့ဆုတောင်း ပြည့်ဝပါစေ!'}
      </p>

      {/* 3-Tier Luxury Rose-Gold Velvet Birthday Cake */}
      <div className="mx-auto mt-10 flex max-w-[300px] flex-col items-center select-none">
        {/* 5 Interactive Candles */}
        <div className="relative z-20 flex items-end justify-center gap-5 sm:gap-6">
          {litCandles.map((lit, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => blowCandle(idx)}
              aria-label={`Blow out candle ${idx + 1}`}
              className="group relative flex flex-col items-center pt-10 focus:outline-none"
            >
              {/* Flame or Rising Smoke Puff */}
              {lit ? (
                <span className="flame-outer absolute top-1 left-1/2 flex h-8 w-4 items-end justify-center">
                  <span className="block h-7 w-3.5 rounded-full bg-gradient-to-t from-amber-500 via-yellow-300 to-white shadow-[0_0_20px_rgba(251,191,36,0.95)]" />
                  <span className="absolute bottom-1 h-3.5 w-1.5 rounded-full bg-white" />
                </span>
              ) : (
                recentlyBlown.includes(idx) && (
                  <span className="smoke-puff pointer-events-none absolute top-2 left-1/2 text-xs text-rose-100/70">
                    ☁
                  </span>
                )
              )}

              {/* Wick */}
              <span className="h-2 w-[2px] rounded-full bg-slate-800" />
              {/* Striped Rose-Gold Candle Body */}
              <span className="h-11 w-3.5 rounded-t-md border border-amber-100/40 bg-[repeating-linear-gradient(135deg,#f7d6d0,#f7d6d0_5px,#c97b84_5px,#c97b84_10px)] shadow-md transition-transform group-hover:scale-110" />
            </button>
          ))}
        </div>

        {/* Top Tier — Cream Frosting Drip */}
        <div className="relative z-10 -mt-0.5 h-5 w-44 rounded-t-2xl bg-gradient-to-r from-[#fce7e4] via-[#fff5f2] to-[#f6d0c8] shadow-inner">
          <div className="absolute -bottom-1.5 left-4 h-3 w-3 rounded-full bg-[#fff5f2]" />
          <div className="absolute -bottom-2.5 left-12 h-4 w-3.5 rounded-full bg-[#fce7e4]" />
          <div className="absolute -bottom-1.5 left-24 h-3 w-3 rounded-full bg-[#fff5f2]" />
          <div className="absolute -bottom-2 right-7 h-3.5 w-3.5 rounded-full bg-[#f6d0c8]" />
        </div>

        {/* Middle Tier — Berry Rose Velvet */}
        <div className="flex h-14 w-44 items-center justify-center border-x border-rose-200/20 bg-gradient-to-r from-[#7e2948] via-[#b75d72] to-[#7e2948] shadow-lg">
          <span className="font-editorial text-xs font-semibold tracking-[0.22em] text-amber-100 uppercase">
            {BIRTHDAY_CONFIG.monogram} • VIP
          </span>
        </div>

        {/* Bottom Tier — Luxury Champagne & Rose-Gold Band */}
        <div className="relative flex h-18 w-60 flex-col items-center justify-center rounded-t-xl rounded-b-2xl border-t-[3px] border-amber-200/80 bg-gradient-to-r from-[#5a1c38] via-[#9e4761] to-[#5a1c38] shadow-2xl">
          <div className="flex items-center gap-3 text-xs text-amber-200/90">
            <span>✦</span>
            <span className="font-editorial tracking-[0.2em] uppercase">Happy Birthday</span>
            <span>✦</span>
          </div>
          <div className="mt-1.5 flex gap-2">
            {Array.from({ length: 9 }).map((_, i) => (
              <span key={i} className="h-1.5 w-1.5 rounded-full bg-amber-200/80" />
            ))}
          </div>
        </div>

        {/* Gold Cake Stand */}
        <div className="mt-1 h-2.5 w-68 rounded-full bg-gradient-to-r from-[#7c5338] via-[#f6e0b5] to-[#7c5338] shadow-lg" />
        <div className="h-4 w-16 bg-gradient-to-b from-[#d4a373] to-[#6b4226] opacity-80" />
        <div className="h-2 w-32 rounded-full bg-gradient-to-r from-[#6b4226] via-[#f6e0b5] to-[#6b4226]" />
      </div>

      {/* Action Buttons */}
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        {!allBlown ? (
          <button
            type="button"
            onClick={blowAllCandles}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#e5a49b] via-[#f6e0b5] to-[#e5a49b] px-5 py-2.5 text-xs font-bold text-[#1d0a16] shadow-lg shadow-rose-500/20 transition hover:scale-105 active:scale-95"
          >
            <Wind className="h-3.5 w-3.5" />
            {BIRTHDAY_CONFIG.cake.blowAllBtnMy}
          </button>
        ) : (
          <button
            type="button"
            onClick={relight}
            className="inline-flex items-center gap-2 rounded-full border border-amber-200/40 bg-white/5 px-5 py-2.5 text-xs font-semibold text-amber-100 transition hover:bg-white/10"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {BIRTHDAY_CONFIG.cake.relightBtnMy}
          </button>
        )}
      </div>

      {/* Unlocked Wish Reveal */}
      <AnimatePresence>
        {allBlown && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10 }}
            className="mt-6 rounded-2xl border border-amber-200/40 bg-gradient-to-br from-rose-500/15 via-amber-400/10 to-transparent p-5 text-center"
          >
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-200">
              <Sparkles className="h-4 w-4" />
              {BIRTHDAY_CONFIG.cake.unlockedTitleMy}
            </div>
            <p className="font-myanmar mt-2 text-xs leading-relaxed text-rose-50/90 sm:text-sm">
              {BIRTHDAY_CONFIG.cake.unlockedMessageMy}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
