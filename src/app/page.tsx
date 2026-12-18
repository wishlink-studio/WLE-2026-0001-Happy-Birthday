'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import confetti from 'canvas-confetti';
import { Sparkles, PartyPopper, Heart, CalendarHeart, MapPin, Ticket, ArrowDown } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '@/config/birthday.config';
import { AmbientCanvas } from '@/components/AmbientCanvas';
import { RoseGoldParticles } from '@/components/RoseGoldParticles';
import { EnvelopeIntro } from '@/components/EnvelopeIntro';
import { PartyVenueCard } from '@/components/PartyVenueCard';
import { InteractiveCake } from '@/components/InteractiveCake';
import { MemoryGallery } from '@/components/MemoryGallery';
import { SurpriseGiftBox } from '@/components/SurpriseGiftBox';
import { RsvpTicketCard } from '@/components/RsvpTicketCard';
import { WishesWall } from '@/components/WishesWall';
import { QrShareCard } from '@/components/QrShareCard';
import { BirthdayMusicPlayer, BirthdayMusicHandle } from '@/components/BirthdayMusicPlayer';

gsap.registerPlugin(ScrollTrigger);

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isLiveNow: boolean;
}

function computeCountdown(targetIso: string): CountdownState {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isLiveNow: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isLiveNow: false };
}

export default function HappyBirthdayPage() {
  const [introOpen, setIntroOpen] = useState(false);
  const [countdown, setCountdown] = useState<CountdownState>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isLiveNow: false,
  });
  const musicRef = useRef<BirthdayMusicHandle>(null);
  const letterRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  useEffect(() => {
    setCountdown(computeCountdown(BIRTHDAY_CONFIG.targetIsoDate));
    const timer = setInterval(() => {
      setCountdown(computeCountdown(BIRTHDAY_CONFIG.targetIsoDate));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!introOpen || !letterRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.letter-para', {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.16,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: letterRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, letterRef);
    return () => ctx.revert();
  }, [introOpen]);

  const handleUnveil = () => {
    setIntroOpen(true);
    musicRef.current?.startMusic();
  };

  const launchFireworks = () => {
    const palette = ['#f7d6d0', '#e5a49b', '#f6e0b5', '#f472b6', '#ffffff'];
    confetti({ particleCount: 95, spread: 85, origin: { y: 0.55 }, colors: palette });
    setTimeout(() => {
      confetti({ particleCount: 60, angle: 65, spread: 65, origin: { x: 0.08, y: 0.65 }, colors: palette });
      confetti({ particleCount: 60, angle: 115, spread: 65, origin: { x: 0.92, y: 0.65 }, colors: palette });
    }, 240);
    setTimeout(() => {
      confetti({ particleCount: 70, spread: 105, origin: { y: 0.4 }, colors: palette });
    }, 520);
  };

  return (
    <div className="relative min-h-screen overflow-hidden pb-28">
      {/* Live Canvas Bokeh + Rose Petals + Interactive Pointer Sparkle Trail */}
      <AmbientCanvas />
      <RoseGoldParticles />

      {/* Top Rose-Gold Scroll Progress Ribbon */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed left-0 right-0 top-0 z-40 h-[3px] origin-left bg-gradient-to-r from-[#c97b84] via-[#f6e0b5] to-[#f472b6] shadow-[0_0_12px_rgba(246,224,181,0.85)]"
      />

      <EnvelopeIntro isOpen={introOpen} onUnveil={handleUnveil} />
      <BirthdayMusicPlayer ref={musicRef} />

      {/* Floating Quick-Jump Navigation Pill */}
      {introOpen && (
        <motion.nav
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.5 }}
          aria-label="Invitation sections"
          className="sticky top-3 z-30 mx-auto mt-3 flex w-fit max-w-[94vw] items-center gap-1 overflow-x-auto rounded-full border border-rose-200/25 bg-[#160822]/85 px-2.5 py-1.5 text-[11px] font-semibold text-rose-100 shadow-2xl backdrop-blur-xl"
        >
          {[
            { href: '#hero', label: 'Home' },
            { href: '#venue', label: 'Venue' },
            { href: '#cake', label: 'Cake' },
            { href: '#gallery', label: 'Photos' },
            { href: '#rsvp', label: 'VIP RSVP' },
            { href: '#wishes', label: 'Wishes' },
          ].map((nav) => (
            <a
              key={nav.href}
              href={nav.href}
              className="whitespace-nowrap rounded-full px-3 py-1 transition hover:bg-rose-400/25 hover:text-amber-100"
            >
              {nav.label}
            </a>
          ))}
        </motion.nav>
      )}

      <main className="relative z-10 mx-auto max-w-md space-y-9 px-4 pt-5 sm:max-w-2xl sm:px-6 sm:pt-8">
        {/* 1. CINEMATIC HERO WITH REAL EDITORIAL PORTRAIT */}
        <motion.section
          id="hero"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="velvet-card relative overflow-hidden rounded-[2.4rem] px-5 pb-9 pt-8 text-center sm:px-10 sm:pb-12 sm:pt-10"
        >
          <div className="shimmer-sweep pointer-events-none absolute inset-0" />

          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 }}
            className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/40 bg-amber-300/12 px-4 py-1 text-[10px] font-bold tracking-[0.25em] text-amber-200 uppercase"
          >
            <Sparkles className="h-3 w-3" />
            {BIRTHDAY_CONFIG.hero.eyebrowEn}
          </motion.span>

          {/* Real Editorial Portrait Frame with Floating Badges */}
          <div className="relative mx-auto mt-6 w-56 sm:w-64">
            <span className="animate-spin-slow pointer-events-none absolute -inset-3 rounded-[2.4rem] border border-dashed border-amber-200/40" />
            <span className="pointer-events-none absolute -inset-2 rounded-[2.2rem] bg-gradient-to-tr from-[#b76e79] via-[#f6e0b5] to-[#e5a49b] opacity-30 blur-xl" />

            <motion.div
              whileHover={{ scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 180, damping: 16 }}
              className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] border-2 border-amber-100/75 shadow-[0_25px_60px_rgba(0,0,0,0.75)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={BIRTHDAY_CONFIG.avatarImageUrl}
                alt={BIRTHDAY_CONFIG.nameEn}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#16071f] via-transparent to-transparent opacity-70" />
              <div className="absolute bottom-3 left-3 right-3 text-center">
                <p className="font-editorial text-2xl font-bold italic text-amber-50 drop-shadow">
                  {BIRTHDAY_CONFIG.nameEn}
                </p>
                <p className="text-[10px] font-semibold tracking-[0.2em] text-rose-200 uppercase">
                  {BIRTHDAY_CONFIG.handle}
                </p>
              </div>
            </motion.div>

            {/* Floating Glass Pill Badges */}
            <div className="animate-float-gentle absolute -left-5 top-6 rounded-2xl border border-amber-200/45 bg-[#1b0b26]/90 px-3 py-1.5 text-left shadow-xl backdrop-blur-md">
              <p className="text-[9px] font-bold tracking-widest text-amber-200 uppercase">TURNING</p>
              <p className="font-editorial text-xl font-bold leading-none text-white">24</p>
            </div>
            <div
              className="animate-float-gentle absolute -right-5 bottom-12 rounded-2xl border border-rose-300/45 bg-[#1b0b26]/90 px-3 py-1.5 text-right shadow-xl backdrop-blur-md"
              style={{ animationDelay: '1.2s' }}
            >
              <p className="text-[9px] font-bold tracking-widest text-rose-200 uppercase">YANGON</p>
              <p className="font-mono text-xs font-bold text-amber-100">DEC 26</p>
            </div>
          </div>

          <p className="font-editorial mt-7 text-xs font-semibold tracking-[0.28em] text-amber-200/90 uppercase">
            {BIRTHDAY_CONFIG.ageOrMilestoneEn}
          </p>

          <h1 className="font-myanmar mt-2 text-2xl font-extrabold text-rosegold sm:text-4xl">
            {BIRTHDAY_CONFIG.hero.greetingMy}
          </h1>

          <p className="font-myanmar mx-auto mt-3 max-w-md text-xs leading-relaxed text-rose-100/85 sm:text-sm">
            {BIRTHDAY_CONFIG.hero.taglineMy}
          </p>

          {/* Party Date & Venue Pill */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200/25 bg-black/40 px-3.5 py-1.5 text-[11px] text-amber-100">
              <CalendarHeart className="h-3.5 w-3.5 text-rose-300" />
              <span className="font-myanmar">{BIRTHDAY_CONFIG.party.dateMy}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200/25 bg-black/40 px-3.5 py-1.5 text-[11px] text-rose-100">
              <MapPin className="h-3.5 w-3.5 text-amber-200" />
              <span>Skyline Velvet Rooftop • Yangon</span>
            </span>
          </div>

          {/* Animated Flip-Style Countdown */}
          {!countdown.isLiveNow ? (
            <div className="mx-auto mt-6 grid max-w-sm grid-cols-4 gap-2.5">
              {[
                { label: 'ရက်', en: 'DAYS', val: countdown.days },
                { label: 'နာရီ', en: 'HRS', val: countdown.hours },
                { label: 'မိနစ်', en: 'MINS', val: countdown.minutes },
                { label: 'စက္ကန့်', en: 'SECS', val: countdown.seconds },
              ].map((u) => (
                <motion.div
                  key={u.en}
                  whileHover={{ y: -3 }}
                  className="rounded-2xl border border-amber-200/25 bg-gradient-to-b from-white/10 to-black/50 py-3 shadow-inner"
                >
                  <motion.div
                    key={u.val}
                    initial={{ scale: 1.15, opacity: 0.7 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.22 }}
                    className="font-mono text-xl font-black text-amber-200 sm:text-2xl"
                  >
                    {String(u.val).padStart(2, '0')}
                  </motion.div>
                  <div className="font-myanmar text-[10px] text-rose-200/80">{u.label}</div>
                </motion.div>
              ))}
            </div>
          ) : (
            <p className="font-myanmar mt-5 text-sm font-bold text-amber-200">
              ✨ ယနေ့သည် မွေးနေ့ပါတီည ဖြစ်ပါသည်! ✨
            </p>
          )}

          {/* Hero Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#rsvp"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d48b84] via-[#f6e0b5] to-[#d48b84] px-6 py-3 text-xs font-extrabold text-[#1a0a16] shadow-xl shadow-rose-500/25 transition hover:scale-105 active:scale-95"
            >
              <Ticket className="h-4 w-4" />
              RSVP & VIP Pass ယူမည်
            </a>
            <button
              type="button"
              onClick={launchFireworks}
              className="inline-flex items-center gap-2 rounded-full border border-rose-200/35 bg-white/8 px-5 py-3 text-xs font-bold text-amber-100 transition hover:bg-white/15 active:scale-95"
            >
              <PartyPopper className="h-4 w-4 text-amber-200" />
              {BIRTHDAY_CONFIG.hero.fireworkBtnMy}
            </button>
          </div>

          <a
            href="#venue"
            className="mt-6 inline-flex items-center gap-1 text-[11px] text-rose-200/60 transition hover:text-amber-200"
          >
            <span>Scroll to explore party details</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          </a>
        </motion.section>

        {/* 2. ROOFTOP PARTY VENUE, DRESS CODE & 5-STAGE EVENING ITINERARY */}
        <div id="venue">
          <PartyVenueCard />
        </div>

        {/* 3. INTERACTIVE 3-TIER ANIMATED BIRTHDAY CAKE */}
        <div id="cake">
          <InteractiveCake />
        </div>

        {/* 4. PERSONAL INVITATION LETTER WITH REAL VELVET FLAT-LAY HEADER */}
        <section
          ref={letterRef}
          className="velvet-card relative overflow-hidden rounded-[2.2rem]"
        >
          <div className="relative h-44 w-full overflow-hidden sm:h-52">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/memory-flatlay.jpg`}
              alt="Velvet Birthday Invitation Flatlay"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#160822] via-[#160822]/45 to-transparent" />
            <div className="absolute bottom-4 left-6 right-6 text-center">
              <span className="font-editorial text-xs font-semibold tracking-[0.26em] text-amber-200 uppercase">
                {BIRTHDAY_CONFIG.letter.eyebrowEn}
              </span>
              <h2 className="font-myanmar mt-1 text-xl font-bold text-rosegold sm:text-2xl">
                {BIRTHDAY_CONFIG.letter.titleMy}
              </h2>
            </div>
          </div>

          <div className="p-6 sm:p-9">
            <div className="space-y-4 rounded-2xl border border-amber-200/20 bg-black/30 p-5 sm:p-7">
              <p className="letter-para font-myanmar text-sm font-bold text-amber-200">
                {BIRTHDAY_CONFIG.letter.salutationMy}
              </p>
              {BIRTHDAY_CONFIG.letter.paragraphsMy.map((para, idx) => (
                <p
                  key={idx}
                  className="letter-para font-myanmar text-xs leading-loose text-rose-50/90 sm:text-sm"
                >
                  {para}
                </p>
              ))}
              <div className="letter-para border-t border-rose-200/15 pt-4 text-right">
                <p className="font-myanmar text-xs text-rose-200/75">
                  {BIRTHDAY_CONFIG.letter.closingMy}
                </p>
                <p className="font-myanmar mt-1 text-sm font-bold text-amber-100">
                  {BIRTHDAY_CONFIG.letter.signatureMy}
                </p>
                <p className="font-editorial mt-0.5 text-sm italic text-rose-300">
                  {BIRTHDAY_CONFIG.letter.signatureEn}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. REAL HIGH-RES PHOTO LOOKBOOK GALLERY WITH LIGHTBOX */}
        <div id="gallery">
          <MemoryGallery />
        </div>

        {/* 6. TAP-3-TIMES SURPRISE GUEST GIFT BOX */}
        <SurpriseGiftBox />

        {/* 7. INTERACTIVE RSVP FORM -> INSTANT HOLOGRAPHIC VIP ENTRY PASS */}
        <div id="rsvp">
          <RsvpTicketCard />
        </div>

        {/* 8. LIVE INTERACTIVE WISHES WALL */}
        <div id="wishes">
          <WishesWall />
        </div>

        {/* 9. SHAREABLE PARTY QR CODE KIT */}
        <QrShareCard />

        {/* FOOTER */}
        <footer className="pb-8 pt-2 text-center text-xs text-rose-200/65">
          <div className="inline-flex items-center gap-1.5">
            <span>Crafted with</span>
            <Heart className="h-3.5 w-3.5 fill-rose-400 text-rose-400" />
            <span>by</span>
            <strong className="text-amber-100">WishLink Events</strong>
            <span>• WishLink Studio</span>
          </div>
          {BIRTHDAY_CONFIG.isShowcaseDemo && (
            <p className="font-myanmar mt-1.5 text-[10px] text-rose-200/45">
              {BIRTHDAY_CONFIG.showcaseNoticeMy}
            </p>
          )}
        </footer>
      </main>
    </div>
  );
}
