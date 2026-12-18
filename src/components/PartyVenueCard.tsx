'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Sparkles, CalendarPlus, ExternalLink, Shirt, Car } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '@/config/birthday.config';

export function PartyVenueCard() {
  const { party } = BIRTHDAY_CONFIG;
  const [activeSwatch, setActiveSwatch] = useState(0);

  return (
    <motion.section
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7 }}
      className="space-y-6"
    >
      {/* Luxury Rooftop Venue Hero Card */}
      <div className="velvet-card group overflow-hidden rounded-[2.2rem]">
        <div className="relative h-60 w-full overflow-hidden sm:h-72">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={party.venueImageUrl}
            alt={party.venueNameEn}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#12071b] via-[#12071b]/45 to-transparent" />

          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-amber-200/40 bg-black/55 px-3.5 py-1 text-[10px] font-bold tracking-[0.22em] text-amber-200 uppercase backdrop-blur-md">
            <Sparkles className="h-3 w-3" />
            PARTY VENUE & INVITATION
          </span>

          <div className="absolute bottom-4 left-5 right-5">
            <p className="font-editorial text-xs tracking-[0.25em] text-amber-200 uppercase">
              {party.dateEn} • {party.timeEn}
            </p>
            <h2 className="font-myanmar mt-1 text-xl font-bold text-white drop-shadow sm:text-2xl">
              {party.venueNameMy}
            </h2>
            <p className="text-xs font-medium text-rose-200/90">{party.venueNameEn}</p>
          </div>
        </div>

        <div className="space-y-5 p-6 sm:p-8">
          {/* Date, Time & Address Grid */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-rose-200/18 bg-black/30 p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-200">
                <Clock className="h-4 w-4 text-rose-300" />
                <span className="font-myanmar">နေ့ရက်နှင့် အချိန်</span>
              </div>
              <p className="font-myanmar mt-2 text-xs font-semibold text-white">
                {party.dateMy}
              </p>
              <p className="font-myanmar mt-0.5 text-xs text-rose-100/80">
                {party.timeMy}
              </p>
            </div>

            <div className="rounded-2xl border border-rose-200/18 bg-black/30 p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-200">
                <MapPin className="h-4 w-4 text-rose-300" />
                <span className="font-myanmar">တည်နေရာ</span>
              </div>
              <p className="font-myanmar mt-2 text-xs font-semibold text-white">
                {party.addressMy}
              </p>
              <p className="mt-0.5 text-[11px] text-rose-100/75">{party.addressEn}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-amber-200/15 bg-amber-300/5 px-4 py-2.5 text-[11px] text-rose-100/85">
            <Car className="h-4 w-4 shrink-0 text-amber-200" />
            <span className="font-myanmar">{party.parkingNoteMy}</span>
          </div>

          {/* Interactive Map & Calendar Action Buttons */}
          <div className="grid gap-3 sm:grid-cols-2">
            <a
              href={party.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#e5a49b] via-[#f6e0b5] to-[#e5a49b] px-5 py-3 text-xs font-bold text-[#1a0a16] shadow-lg shadow-rose-500/20 transition hover:scale-[1.02] active:scale-95"
            >
              <MapPin className="h-4 w-4" />
              Google Maps ဖြင့် လမ်းညွှန်ကြည့်မည်
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={party.googleCalendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-rose-200/35 bg-white/5 px-5 py-3 text-xs font-bold text-amber-100 transition hover:bg-white/15 active:scale-95"
            >
              <CalendarPlus className="h-4 w-4 text-amber-200" />
              Save to Calendar
            </a>
          </div>

          {/* Interactive Dress Code Swatches */}
          <div className="rounded-2xl border border-rose-200/18 bg-black/25 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Shirt className="h-4 w-4 text-rose-300" />
                <h3 className="font-myanmar text-sm font-bold text-amber-100">
                  ဝတ်စားဆင်ယင်မှု (Dress Code)
                </h3>
              </div>
              <span className="font-editorial text-xs italic text-rose-200">
                {party.dressCodeEn}
              </span>
            </div>
            <p className="font-myanmar mt-1.5 text-xs text-rose-100/75">
              {party.dressCodeMy}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              {party.dressSwatches.map((sw, idx) => (
                <motion.button
                  key={sw.name}
                  type="button"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setActiveSwatch(idx)}
                  className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] transition ${
                    activeSwatch === idx
                      ? 'border-amber-200 bg-white/15 text-white shadow-lg'
                      : 'border-white/15 bg-black/35 text-rose-100/75'
                  }`}
                >
                  <span
                    className="h-4 w-4 rounded-full border border-white/40 shadow-inner"
                    style={{ backgroundColor: sw.hex }}
                  />
                  <span>{sw.name}</span>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Animated Party Program Timeline */}
      <div className="velvet-card rounded-[2.2rem] px-6 py-8 sm:px-8">
        <div className="text-center">
          <span className="font-editorial text-xs font-semibold tracking-[0.26em] text-amber-200/90 uppercase">
            EVENING ITINERARY
          </span>
          <h3 className="font-myanmar mt-1.5 text-xl font-bold text-rosegold sm:text-2xl">
            မွေးနေ့ပါတီ အစီအစဉ်များ
          </h3>
        </div>

        <div className="relative mt-7 space-y-4 before:absolute before:bottom-3 before:left-[15px] before:top-3 before:w-[2px] before:bg-gradient-to-b before:from-amber-200/70 before:via-rose-400/60 before:to-transparent">
          {party.schedule.map((slot, idx) => (
            <motion.div
              key={slot.time}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: idx * 0.09, duration: 0.5 }}
              whileHover={{ x: 4 }}
              className="relative pl-10"
            >
              <span className="absolute left-[7px] top-4 flex h-4 w-4 items-center justify-center rounded-full bg-[#1a0a18] ring-2 ring-amber-200">
                <span className="h-2 w-2 animate-pulse rounded-full bg-rose-300" />
              </span>

              <div className="rounded-2xl border border-rose-200/18 bg-gradient-to-r from-rose-400/10 via-black/35 to-black/20 p-4 transition hover:border-amber-200/45">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-amber-300/15 px-3 py-0.5 font-mono text-[11px] font-bold text-amber-200">
                    {slot.time}
                  </span>
                  <span className="font-editorial text-xs italic text-rose-200/80">
                    {slot.titleEn}
                  </span>
                </div>
                <p className="font-myanmar mt-2 text-sm font-bold text-white">
                  {slot.titleMy}
                </p>
                <p className="font-myanmar mt-1 text-xs text-rose-100/75">
                  {slot.descMy}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
