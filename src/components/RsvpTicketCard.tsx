'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import QRCode from 'qrcode';
import { Ticket, CheckCircle2, Users, Music2, Sparkles, RotateCcw } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '@/config/birthday.config';
import { sendBirthdayTelegramAlert } from '@/lib/notify';

interface RsvpRecord {
  guestName: string;
  phone: string;
  attending: 'yes' | 'wish';
  guests: number;
  songRequest: string;
  passCode: string;
}

const RSVP_STORAGE_KEY = 'wishlink_wle_2026_0001_rsvp_v1';

export function RsvpTicketCard() {
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [attending, setAttending] = useState<'yes' | 'wish'>('yes');
  const [guests, setGuests] = useState(1);
  const [songRequest, setSongRequest] = useState('');
  const [confirmed, setConfirmed] = useState<RsvpRecord | null>(null);
  const [ticketQr, setTicketQr] = useState('');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(RSVP_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as RsvpRecord;
        if (parsed?.passCode) setConfirmed(parsed);
      }
    } catch {
      // Ignore storage read issues
    }
  }, []);

  useEffect(() => {
    if (!confirmed) return;
    const payload = `WISHLINK-VIP|${confirmed.passCode}|${confirmed.guestName}|GUESTS:${confirmed.guests}`;
    QRCode.toDataURL(payload, {
      width: 180,
      margin: 2,
      color: { dark: '#1e0b1a', light: '#fff6f3' },
    })
      .then(setTicketQr)
      .catch(() => {});
  }, [confirmed]);

  const handleRsvp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;

    const code = `VIP-${Math.floor(1000 + Math.random() * 9000)}`;
    const record: RsvpRecord = {
      guestName: guestName.trim(),
      phone: phone.trim() || 'VIP Guest',
      attending,
      guests: attending === 'yes' ? guests : 0,
      songRequest: songRequest.trim(),
      passCode: code,
    };

    setConfirmed(record);
    try {
      window.localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage errors
    }

    void sendBirthdayTelegramAlert({
      eventType: 'rsvp',
      title: `🎟️ New Party RSVP — ${record.guestName}`,
      details: {
        'Guest Name': record.guestName,
        'Contact / Handle': record.phone,
        Attendance: record.attending === 'yes' ? 'Attending ✨' : 'Sending Warm Wishes ♥',
        'Guest Count': record.guests,
        'VIP Pass Code': record.passCode,
        'Song Request': record.songRequest || 'None',
      },
    });

    confetti({
      particleCount: 95,
      spread: 85,
      origin: { y: 0.65 },
      colors: ['#f7d6d0', '#e5a49b', '#f6e0b5', '#f472b6', '#ffffff'],
    });
  };

  const resetRsvp = () => {
    setConfirmed(null);
    try {
      window.localStorage.removeItem(RSVP_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.65 }}
      className="velvet-card relative overflow-hidden rounded-[2.2rem] px-5 py-8 sm:px-8"
    >
      <div className="text-center">
        <span className="font-editorial inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.26em] text-amber-200/90 uppercase">
          <Ticket className="h-3.5 w-3.5 text-rose-300" />
          VIP PARTY RSVP & DIGITAL ENTRY PASS
        </span>
        <h2 className="font-myanmar mt-1.5 text-xl font-bold text-rosegold sm:text-2xl">
          ပါတီတက်ရောက်ရန် အတည်ပြုပေးပါ (RSVP)
        </h2>
        <p className="font-myanmar mt-1 text-xs text-rose-100/75">
          အမည်ဖြည့်သွင်းပြီးသည်နှင့် သင့်အတွက် ကိုယ်ပိုင် VIP Entry QR Pass ချက်ချင်း ထွက်ပေါ်လာပါမည်
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!confirmed ? (
          <motion.form
            key="rsvp-form"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            onSubmit={handleRsvp}
            className="mt-6 space-y-4"
          >
            {/* Attendance Toggle */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setAttending('yes')}
                className={`rounded-2xl border px-3 py-3 text-xs font-bold transition ${
                  attending === 'yes'
                    ? 'border-amber-200/70 bg-gradient-to-r from-rose-500/30 to-amber-400/20 text-white shadow-lg'
                    : 'border-white/15 bg-black/30 text-rose-200/70'
                }`}
              >
                <span className="font-myanmar block">တက်ရောက်ပါမည် ✨</span>
                <span className="text-[10px] font-normal opacity-80">Joyfully Attending</span>
              </button>
              <button
                type="button"
                onClick={() => setAttending('wish')}
                className={`rounded-2xl border px-3 py-3 text-xs font-bold transition ${
                  attending === 'wish'
                    ? 'border-amber-200/70 bg-gradient-to-r from-rose-500/30 to-amber-400/20 text-white shadow-lg'
                    : 'border-white/15 bg-black/30 text-rose-200/70'
                }`}
              >
                <span className="font-myanmar block">အဝေးမှ ဆုတောင်းမည် ♥</span>
                <span className="text-[10px] font-normal opacity-80">Sending Warm Wishes</span>
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="သင့်အမည် (Guest Full Name) *"
                className="font-myanmar w-full rounded-2xl border border-rose-200/25 bg-black/35 px-4 py-3 text-xs text-white placeholder:text-rose-200/45 focus:border-amber-200/70 focus:outline-none"
              />
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="ဖုန်းနံပါတ် / @TikTok Handle"
                className="font-myanmar w-full rounded-2xl border border-rose-200/25 bg-black/35 px-4 py-3 text-xs text-white placeholder:text-rose-200/45 focus:border-amber-200/70 focus:outline-none"
              />
            </div>

            {attending === 'yes' && (
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex items-center justify-between rounded-2xl border border-rose-200/20 bg-black/35 px-4 py-2.5">
                  <span className="font-myanmar inline-flex items-center gap-1.5 text-xs text-rose-100">
                    <Users className="h-3.5 w-3.5 text-amber-200" /> လူဦးရေ
                  </span>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setGuests(num)}
                        className={`h-7 w-7 rounded-full text-xs font-bold transition ${
                          guests === num
                            ? 'bg-amber-200 text-[#1a0a16]'
                            : 'bg-white/10 text-rose-100 hover:bg-white/20'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <Music2 className="pointer-events-none absolute left-3.5 top-3.5 h-3.5 w-3.5 text-rose-300/70" />
                  <input
                    type="text"
                    value={songRequest}
                    onChange={(e) => setSongRequest(e.target.value)}
                    placeholder="ပါတီမှာ ဖွင့်စေချင်တဲ့ သီချင်း (Optional)"
                    className="font-myanmar w-full rounded-2xl border border-rose-200/25 bg-black/35 py-3 pl-9 pr-4 text-xs text-white placeholder:text-rose-200/45 focus:border-amber-200/70 focus:outline-none"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#d48b84] via-[#f6e0b5] to-[#d48b84] px-6 py-3.5 text-xs font-extrabold text-[#1a0a16] shadow-xl shadow-rose-500/25 transition hover:scale-[1.01] hover:brightness-110 active:scale-[0.98]"
            >
              <Sparkles className="h-4 w-4" />
              VIP Entry Pass ရယူမည် (Confirm RSVP)
            </button>
          </motion.form>
        ) : (
          <motion.div
            key="vip-ticket"
            initial={{ opacity: 0, rotateX: -20, scale: 0.92 }}
            animate={{ opacity: 1, rotateX: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 160, damping: 16 }}
            className="mt-6 overflow-hidden rounded-3xl border-2 border-amber-200/60 bg-gradient-to-br from-[#35132b] via-[#1c0b22] to-[#301a12] shadow-[0_20px_60px_rgba(229,164,155,0.28)]"
          >
            {/* Ticket Header */}
            <div className="flex items-center justify-between border-b border-dashed border-amber-200/35 bg-black/30 px-5 py-3.5">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                <span className="font-editorial text-xs font-bold tracking-[0.22em] text-amber-200 uppercase">
                  VIP VELVET ENTRY PASS
                </span>
              </div>
              <span className="rounded-full bg-amber-200/20 px-3 py-0.5 font-mono text-xs font-bold text-amber-100">
                {confirmed.passCode}
              </span>
            </div>

            {/* Ticket Body */}
            <div className="grid items-center gap-5 p-5 sm:grid-cols-[1fr_auto]">
              <div className="space-y-2 text-left">
                <p className="text-[10px] tracking-[0.2em] text-rose-200/80 uppercase">
                  GUEST OF HONOR INVITEE
                </p>
                <h3 className="font-myanmar text-2xl font-extrabold text-rosegold">
                  {confirmed.guestName}
                </h3>
                <p className="font-myanmar text-xs text-rose-100/85">
                  {confirmed.attending === 'yes'
                    ? `✓ တက်ရောက်မည့် လူဦးရေ: ${confirmed.guests} ဦး • ${BIRTHDAY_CONFIG.party.dateMy}`
                    : '♥ အဝေးမှ မွေးနေ့ဆုတောင်း ပေးပို့ထားပါသည်'}
                </p>
                <p className="text-[11px] text-amber-100/80">
                  {BIRTHDAY_CONFIG.party.venueNameEn}
                </p>
                {confirmed.songRequest && (
                  <p className="font-myanmar text-[11px] text-rose-200/80">
                    ♫ DJ Song Request: {confirmed.songRequest}
                  </p>
                )}
              </div>

              <div className="flex flex-col items-center">
                <div className="rounded-2xl border border-amber-200/50 bg-[#fff6f3] p-2 shadow-lg">
                  {ticketQr ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={ticketQr} alt="VIP Entry QR" className="h-28 w-28 rounded-lg" />
                  ) : (
                    <div className="flex h-28 w-28 items-center justify-center text-[10px] text-rose-900">
                      QR...
                    </div>
                  )}
                </div>
                <span className="mt-1.5 text-[9px] tracking-widest text-amber-200/80 uppercase">
                  SCREENSHOT TO SAVE
                </span>
              </div>
            </div>

            <div className="border-t border-white/10 bg-black/35 px-5 py-2.5 text-center">
              <button
                type="button"
                onClick={resetRsvp}
                className="inline-flex items-center gap-1.5 text-[11px] text-rose-200/75 hover:text-white"
              >
                <RotateCcw className="h-3 w-3" /> ပြန်လည်ပြင်ဆင်မည် (Edit RSVP)
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
