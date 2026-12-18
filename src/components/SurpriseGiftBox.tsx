'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Gift, Sparkles, RotateCcw } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '@/config/birthday.config';

export function SurpriseGiftBox() {
  const [taps, setTaps] = useState(0);
  const unwrapped = taps >= 3;

  const handleTap = () => {
    if (unwrapped) return;
    const next = taps + 1;
    setTaps(next);

    if (next < 3) {
      confetti({
        particleCount: 20,
        spread: 48,
        origin: { y: 0.65 },
        colors: ['#f6e0b5', '#e5a49b'],
      });
    } else {
      confetti({
        particleCount: 100,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#f7d6d0', '#e5a49b', '#f6e0b5', '#f472b6', '#ffffff'],
      });
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="velvet-card rounded-[2rem] px-6 py-8 text-center sm:px-8"
    >
      <span className="font-editorial text-xs font-semibold tracking-[0.26em] text-amber-200/90 uppercase">
        {BIRTHDAY_CONFIG.gift.eyebrowEn}
      </span>
      <h2 className="font-myanmar mt-1.5 text-xl font-bold text-rosegold sm:text-2xl">
        {BIRTHDAY_CONFIG.gift.titleMy}
      </h2>
      <p className="font-myanmar mt-1 text-xs text-rose-100/75">
        {unwrapped
          ? 'အထူးမွေးနေ့လက်ဆောင် ပွင့်သွားပါပြီ!'
          : `${BIRTHDAY_CONFIG.gift.subtitleMy} (${taps} / 3)`}
      </p>

      <div className="mt-7 flex flex-col items-center">
        <AnimatePresence mode="wait">
          {!unwrapped ? (
            <motion.button
              key="closed-box"
              type="button"
              onClick={handleTap}
              animate={
                taps === 1
                  ? { rotate: [-4, 4, -3, 3, 0], scale: 1.04 }
                  : taps === 2
                  ? { rotate: [-7, 7, -5, 5, 0], scale: 1.09 }
                  : { y: [0, -6, 0] }
              }
              transition={
                taps === 0
                  ? { repeat: Infinity, duration: 2.6, ease: 'easeInOut' }
                  : { duration: 0.45 }
              }
              whileTap={{ scale: 0.92 }}
              className="group relative flex h-36 w-36 flex-col items-center justify-center rounded-3xl border border-amber-200/45 bg-gradient-to-br from-[#9e4761] via-[#c97b84] to-[#5a1c38] shadow-[0_18px_45px_rgba(201,123,132,0.35)] focus:outline-none"
            >
              {/* Gold Ribbon Cross */}
              <span className="pointer-events-none absolute inset-y-0 left-1/2 w-5 -translate-x-1/2 bg-gradient-to-b from-[#fce7b2] via-[#e6b97a] to-[#fce7b2] opacity-85" />
              <span className="pointer-events-none absolute inset-x-0 top-1/2 h-5 -translate-y-1/2 bg-gradient-to-r from-[#fce7b2] via-[#e6b97a] to-[#fce7b2] opacity-85" />
              <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-white/50 bg-[#2b1024]/90 text-amber-200 shadow-lg">
                <Gift className="h-7 w-7" />
              </span>
              <span className="relative z-10 mt-2 rounded-full bg-black/55 px-3 py-0.5 text-[10px] font-bold text-amber-100">
                {taps === 0 ? 'Tap 1/3' : taps === 1 ? 'Tap 2/3' : 'Final Tap!'}
              </span>
            </motion.button>
          ) : (
            <motion.div
              key="opened-voucher"
              initial={{ opacity: 0, scale: 0.85, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="w-full max-w-md rounded-3xl border border-amber-200/50 bg-gradient-to-br from-[#3a152e] via-[#220e25] to-[#2e1c14] p-6 shadow-2xl"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-300/15 px-3.5 py-1 text-[10px] font-bold tracking-[0.2em] text-amber-200 uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                {BIRTHDAY_CONFIG.gift.revealBadgeEn}
              </span>
              <h3 className="font-myanmar mt-3 text-lg font-bold text-white">
                {BIRTHDAY_CONFIG.gift.revealTitleMy}
              </h3>
              <p className="font-myanmar mt-2.5 text-xs leading-relaxed text-rose-100/85">
                {BIRTHDAY_CONFIG.gift.revealBodyMy}
              </p>
              <div className="mt-4 rounded-xl border border-dashed border-amber-200/45 bg-black/35 py-2 font-mono text-xs font-bold tracking-widest text-amber-200">
                {BIRTHDAY_CONFIG.gift.voucherCode}
              </div>
              <button
                type="button"
                onClick={() => setTaps(0)}
                className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-medium text-rose-200/80 hover:text-white"
              >
                <RotateCcw className="h-3 w-3" /> ပြန်ပိတ်မည်
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
