'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Send } from 'lucide-react';
import { BIRTHDAY_CONFIG, WishItem } from '@/config/birthday.config';
import { sendBirthdayTelegramAlert } from '@/lib/notify';

const STORAGE_KEY = 'wishlink_wle_2026_0001_wishes_v1';

export function WishesWall() {
  const [wishes, setWishes] = useState<WishItem[]>(BIRTHDAY_CONFIG.initialWishes);
  const [sender, setSender] = useState('');
  const [role, setRole] = useState('');
  const [message, setMessage] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as WishItem[];
        if (Array.isArray(parsed) && parsed.length > 0) setWishes(parsed);
      }
    } catch {
      // Ignore storage read issues in private browsing
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sender.trim() || !message.trim()) return;

    const newWish: WishItem = {
      id: `w-${Date.now()}`,
      sender: sender.trim(),
      role: role.trim() || 'Birthday Guest',
      message: message.trim(),
      timestamp: 'Just now',
    };

    const updated = [newWish, ...wishes];
    setWishes(updated);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }

    setSender('');
    setRole('');
    setMessage('');
    setSubmittedNotice(true);
    setTimeout(() => setSubmittedNotice(false), 3000);

    void sendBirthdayTelegramAlert({
      eventType: 'birthday_wish',
      title: `💌 New Birthday Wish From ${newWish.sender}`,
      message: newWish.message,
      details: {
        Sender: newWish.sender,
        Relationship: newWish.role,
      },
    });

    confetti({
      particleCount: 40,
      spread: 65,
      origin: { y: 0.78 },
      colors: ['#f7d6d0', '#e5a49b', '#f6e0b5', '#f472b6'],
    });
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6 }}
      className="velvet-card rounded-[2rem] px-5 py-8 sm:px-8"
    >
      <div className="text-center">
        <span className="font-editorial inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.26em] text-amber-200/90 uppercase">
          <Heart className="h-3.5 w-3.5 text-rose-300" />
          FAN & FRIENDS WISHES WALL
        </span>
        <h2 className="font-myanmar mt-1.5 text-xl font-bold text-rosegold sm:text-2xl">
          မွေးနေ့ဆုတောင်းများ ရေးသားရန်
        </h2>
        <p className="font-myanmar mt-1 text-xs text-rose-100/75">
          {BIRTHDAY_CONFIG.nameMy} အတွက် သင့်ရဲ့ မွေးနေ့ဆုတောင်းစကားလေး ချန်ထားခဲ့ပါ
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            type="text"
            value={sender}
            onChange={(e) => setSender(e.target.value)}
            placeholder="သင့်အမည် (သို့) @tiktok handle"
            maxLength={40}
            className="font-myanmar w-full rounded-2xl border border-rose-200/20 bg-black/35 px-4 py-3 text-xs text-white placeholder:text-rose-200/45 focus:border-amber-200/60 focus:outline-none"
          />
          <input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="ဆက်စပ်မှု (ဥပမာ - Fan / Friend)"
            maxLength={32}
            className="font-myanmar w-full rounded-2xl border border-rose-200/20 bg-black/35 px-4 py-3 text-xs text-white placeholder:text-rose-200/45 focus:border-amber-200/60 focus:outline-none"
          />
        </div>
        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="မွေးနေ့ဆုတောင်းစကားလေး ရေးသားပါ..."
          maxLength={280}
          className="font-myanmar w-full rounded-2xl border border-rose-200/20 bg-black/35 px-4 py-3 text-xs text-white placeholder:text-rose-200/45 focus:border-amber-200/60 focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#d48b84] via-[#f1c4b8] to-[#d48b84] px-5 py-3 text-xs font-bold text-[#1a0a16] shadow-lg shadow-rose-500/20 transition hover:brightness-110 active:scale-[0.98]"
        >
          <Send className="h-3.5 w-3.5" />
          မွေးနေ့ဆုတောင်း ပေးပို့မည် (Post Wish)
        </button>
        {submittedNotice && (
          <p className="font-myanmar text-center text-xs text-amber-200">
            ♥ သင့်ရဲ့ မွေးနေ့ဆုတောင်းကို အောင်မြင်စွာ တင်ပြီးပါပြီ!
          </p>
        )}
      </form>

      <div className="mt-6 space-y-3">
        {wishes.map((w) => (
          <motion.div
            key={w.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-rose-200/18 bg-gradient-to-br from-rose-400/10 to-black/30 p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold text-amber-100">{w.sender}</p>
                <span className="text-[10px] text-rose-300/80">{w.role}</span>
              </div>
              <span className="text-[10px] text-rose-200/50">{w.timestamp}</span>
            </div>
            <p className="font-myanmar mt-2 text-xs leading-relaxed text-rose-50/90">
              {w.message}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
