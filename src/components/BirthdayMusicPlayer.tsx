'use client';

import { useEffect, useImperativeHandle, useRef, useState, forwardRef } from 'react';
import { Music, Volume2, VolumeX } from 'lucide-react';

export interface BirthdayMusicHandle {
  startMusic: () => void;
}

// Gentle warm music-box "Happy Birthday" inspired pentatonic chime frequencies (Hz)
const BIRTHDAY_NOTES = [
  { f: 392.0, d: 0.35 }, { f: 392.0, d: 0.25 }, { f: 440.0, d: 0.55 },
  { f: 392.0, d: 0.55 }, { f: 523.25, d: 0.55 }, { f: 493.88, d: 0.9 },
  { f: 392.0, d: 0.35 }, { f: 392.0, d: 0.25 }, { f: 440.0, d: 0.55 },
  { f: 392.0, d: 0.55 }, { f: 587.33, d: 0.55 }, { f: 523.25, d: 0.9 },
  { f: 392.0, d: 0.35 }, { f: 392.0, d: 0.25 }, { f: 783.99, d: 0.55 },
  { f: 659.25, d: 0.55 }, { f: 523.25, d: 0.55 }, { f: 493.88, d: 0.55 }, { f: 440.0, d: 0.85 },
  { f: 698.46, d: 0.35 }, { f: 698.46, d: 0.25 }, { f: 659.25, d: 0.55 },
  { f: 523.25, d: 0.55 }, { f: 587.33, d: 0.55 }, { f: 523.25, d: 1.0 },
];

export const BirthdayMusicPlayer = forwardRef<BirthdayMusicHandle>(function BirthdayMusicPlayer(_, ref) {
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeRef = useRef(false);
  const idxRef = useRef(0);

  const stopMusic = () => {
    activeRef.current = false;
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (ctxRef.current) {
      ctxRef.current.close().catch(() => {});
      ctxRef.current = null;
    }
    setPlaying(false);
  };

  const scheduleNext = () => {
    if (!activeRef.current || !ctxRef.current) return;
    const ctx = ctxRef.current;
    const note = BIRTHDAY_NOTES[idxRef.current % BIRTHDAY_NOTES.length];
    idxRef.current += 1;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(note.f, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(note.f * 2, now);

    gain.gain.setValueAtTime(0.0008, now);
    gain.gain.exponentialRampToValueAtTime(0.05, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + note.d + 0.18);

    const harmGain = ctx.createGain();
    harmGain.gain.setValueAtTime(0.18, now);

    osc.connect(gain);
    harmonic.connect(harmGain);
    harmGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + note.d + 0.22);
    harmonic.stop(now + note.d + 0.22);

    timerRef.current = setTimeout(scheduleNext, note.d * 1000);
  };

  const startMusic = () => {
    if (activeRef.current) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    ctxRef.current = ctx;
    activeRef.current = true;
    idxRef.current = 0;
    setPlaying(true);
    scheduleNext();
  };

  useImperativeHandle(ref, () => ({ startMusic }));

  useEffect(() => {
    return () => stopMusic();
  }, []);

  const toggle = () => {
    if (playing) stopMusic();
    else startMusic();
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? 'Mute birthday music' : 'Play birthday music'}
      className="fixed right-4 bottom-4 z-40 flex items-center gap-2.5 rounded-full border border-rose-200/35 bg-[#1b0c24]/90 px-4 py-2.5 text-xs font-medium text-rose-50 shadow-2xl backdrop-blur-xl transition hover:scale-105 hover:border-amber-200/60 active:scale-95"
    >
      <span
        className={`flex h-7 w-7 items-center justify-center rounded-full ${
          playing
            ? 'animate-spin-slow bg-gradient-to-tr from-[#e5a49b] via-[#f6e0b5] to-[#c97b84] text-[#1a0a16]'
            : 'bg-white/10 text-rose-200'
        }`}
      >
        <Music className="h-3.5 w-3.5" />
      </span>
      <span className="font-myanmar hidden sm:inline">
        {playing ? 'မွေးနေ့တေးသံ ဖွင့်ထားသည်' : 'တေးသံ ဖွင့်မည်'}
      </span>
      {playing ? (
        <Volume2 className="h-4 w-4 text-amber-200" />
      ) : (
        <VolumeX className="h-4 w-4 text-rose-200/60" />
      )}
    </button>
  );
});
