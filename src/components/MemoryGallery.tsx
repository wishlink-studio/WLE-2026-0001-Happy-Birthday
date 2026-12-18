'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, X, Expand } from 'lucide-react';
import { BIRTHDAY_CONFIG, MemoryItem } from '@/config/birthday.config';

export function MemoryGallery() {
  const memories = BIRTHDAY_CONFIG.memories;
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const active: MemoryItem | null = selectedIdx !== null ? memories[selectedIdx] : null;

  const prev = () => {
    if (selectedIdx === null) return;
    setSelectedIdx((selectedIdx - 1 + memories.length) % memories.length);
  };

  const next = () => {
    if (selectedIdx === null) return;
    setSelectedIdx((selectedIdx + 1) % memories.length);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65 }}
      className="space-y-5"
    >
      <div className="text-center">
        <span className="font-editorial inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.26em] text-amber-200/90 uppercase">
          <Camera className="h-3.5 w-3.5 text-rose-300" />
          EXCLUSIVE PHOTO LOOKBOOK
        </span>
        <h2 className="font-myanmar mt-1.5 text-xl font-bold text-rosegold sm:text-2xl">
          မွေးနေ့အမှတ်တရ ဓာတ်ပုံပြခန်း
        </h2>
        <p className="font-myanmar mt-1 text-xs text-rose-100/75">
          ဓာတ်ပုံတစ်ခုချင်းစီကို ထိနှိပ်ပြီး Full-Screen ကြည့်ရှုနိုင်ပါသည်
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3">
        {memories.map((item, idx) => (
          <motion.button
            key={item.id}
            type="button"
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: idx * 0.07, duration: 0.55 }}
            whileHover={{ y: -6, scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setSelectedIdx(idx)}
            className="group velvet-card relative overflow-hidden rounded-2xl text-left transition hover:border-amber-200/60 hover:shadow-[0_18px_45px_rgba(229,164,155,0.22)]"
          >
            <div className={`relative h-40 w-full overflow-hidden bg-gradient-to-br sm:h-44 ${item.palette}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.imageUrl}
                alt={item.titleMy}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

              <span className="absolute left-2.5 top-2.5 rounded-full border border-white/25 bg-black/50 px-2.5 py-0.5 text-[9px] font-bold tracking-wider text-amber-100 backdrop-blur-md">
                {item.tag}
              </span>
              <span className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/45 text-white/90 opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                <Expand className="h-3.5 w-3.5" />
              </span>
              <span className="absolute bottom-2 left-2.5 text-[10px] font-semibold tracking-wider text-amber-200/95">
                {item.dateEn}
              </span>
            </div>

            <div className="p-3">
              <p className="font-myanmar line-clamp-1 text-xs font-bold text-rose-50">
                {item.titleMy}
              </p>
              <p className="font-myanmar mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-rose-100/70">
                {item.captionMy}
              </p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Fullscreen Animated Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-lg"
          >
            <motion.div
              key={active.id}
              initial={{ scale: 0.9, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="velvet-card relative w-full max-w-lg overflow-hidden rounded-3xl"
            >
              <div className="relative h-72 w-full bg-black sm:h-80">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={active.imageUrl}
                  alt={active.titleMy}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12071b] via-transparent to-black/30" />

                <button
                  type="button"
                  onClick={() => setSelectedIdx(null)}
                  aria-label="Close photo preview"
                  className="absolute right-3 top-3 rounded-full bg-black/60 p-2 text-white backdrop-blur-sm transition hover:bg-black/90"
                >
                  <X className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous memory"
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/55 p-2.5 text-white backdrop-blur-sm transition hover:bg-black/85"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={next}
                  aria-label="Next memory"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/55 p-2.5 text-white backdrop-blur-sm transition hover:bg-black/85"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between text-[11px] text-amber-200/95">
                  <span className="font-myanmar">{active.dateMy}</span>
                  <span className="font-editorial tracking-widest uppercase">{active.tag}</span>
                </div>
                <h3 className="font-myanmar mt-2 text-lg font-bold text-white">{active.titleMy}</h3>
                <p className="font-editorial text-sm italic text-rose-200/85">{active.titleEn}</p>
                <p className="font-myanmar mt-2 text-xs leading-relaxed text-rose-100/85">
                  {active.captionMy}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
