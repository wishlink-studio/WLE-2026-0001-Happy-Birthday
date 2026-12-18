'use client';

import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { QrCode, Copy, Check } from 'lucide-react';
import { BIRTHDAY_CONFIG } from '@/config/birthday.config';

export function QrShareCard() {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [pageUrl, setPageUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const url = window.location.href;
    setPageUrl(url);
    QRCode.toDataURL(url, {
      width: 220,
      margin: 2,
      color: { dark: '#240b1f', light: '#fff7f5' },
    })
      .then(setQrDataUrl)
      .catch(() => {});
  }, []);

  const copyLink = async () => {
    if (!pageUrl) return;
    try {
      await navigator.clipboard.writeText(pageUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failures on non-HTTPS fallback
    }
  };

  return (
    <section className="velvet-card rounded-[2rem] px-6 py-8 text-center">
      <span className="font-editorial inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.26em] text-amber-200/90 uppercase">
        <QrCode className="h-3.5 w-3.5 text-rose-300" />
        TIKTOK LIVE & SHARE QR KIT
      </span>
      <h2 className="font-myanmar mt-1.5 text-lg font-bold text-rosegold">
        မွေးနေ့လင့်ခ်ကို မျှဝေရန် QR Code
      </h2>
      <p className="font-myanmar mt-1 text-xs text-rose-100/75">
        TikTok Live မျက်နှာပြင်ပေါ်တွင် တင်ထားရန် (သို့) သူငယ်ချင်းများထံ ပေးပို့ရန်
      </p>

      <div className="mx-auto mt-5 inline-flex flex-col items-center rounded-3xl border border-amber-200/35 bg-[#fff7f5] p-3.5 shadow-2xl">
        {qrDataUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={qrDataUrl} alt="Birthday Website QR Code" className="h-40 w-40 rounded-xl" />
        ) : (
          <div className="flex h-40 w-40 items-center justify-center rounded-xl bg-rose-50 text-xs text-rose-900">
            Generating QR...
          </div>
        )}
        <span className="mt-2 font-mono text-[10px] font-bold tracking-wider text-[#3b1528]">
          {BIRTHDAY_CONFIG.handle}
        </span>
      </div>

      <div className="mt-5">
        <button
          type="button"
          onClick={copyLink}
          className="inline-flex items-center gap-2 rounded-full border border-rose-200/30 bg-white/5 px-5 py-2.5 text-xs font-semibold text-rose-100 transition hover:bg-white/15"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-300" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'လင့်ခ်ကို Copy ကူးပြီးပါပြီ!' : 'ဝဘ်ဆိုဒ်လင့်ခ် Copy ကူးမည် (Copy Link)'}
        </button>
      </div>
    </section>
  );
}
