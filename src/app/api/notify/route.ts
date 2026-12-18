import { NextRequest, NextResponse } from 'next/server';

interface BirthdayNotifyPayload {
  eventType: 'rsvp' | 'birthday_wish';
  title?: string;
  message?: string;
  details?: Record<string, string | number | boolean | undefined>;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as BirthdayNotifyPayload;
    if (!body?.eventType) {
      return NextResponse.json({ ok: false, error: 'Missing eventType' }, { status: 400 });
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    const nowMmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Yangon',
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date());

    const lines: string[] = [
      `<b>🎂 WishLink Events — Birthday Party Alert</b>`,
      `<b>Event:</b> ${escapeHtml(body.title || body.eventType)}`,
    ];

    if (body.message) {
      lines.push(`\n<b>💌 Message / Wish:</b>\n${escapeHtml(String(body.message).slice(0, 1000))}`);
    }

    if (body.details && typeof body.details === 'object') {
      const detailLines = Object.entries(body.details)
        .filter(([, v]) => v !== undefined && v !== '')
        .map(([k, v]) => `• <b>${escapeHtml(k)}:</b> ${escapeHtml(String(v).slice(0, 300))}`);
      if (detailLines.length > 0) {
        lines.push('', ...detailLines);
      }
    }

    lines.push(`\n<i>🕒 ${escapeHtml(nowMmt)} (MMT)</i>`);
    const telegramText = lines.join('\n');

    if (!token || !chatId) {
      console.warn('[Telegram Notify] Skipped: TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID not set.');
      return NextResponse.json({
        ok: true,
        delivered: false,
        reason: 'Telegram credentials not configured yet in .env.local or Vercel Environment Variables.',
      });
    }

    const tgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: telegramText,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
    });

    if (!tgRes.ok) {
      const errText = await tgRes.text();
      console.error('[Telegram Notify] Telegram API error:', errText);
      return NextResponse.json({ ok: false, error: 'Telegram delivery failed' }, { status: 502 });
    }

    return NextResponse.json({ ok: true, delivered: true });
  } catch (err) {
    console.error('[Telegram Notify] Server error:', err);
    return NextResponse.json({ ok: false, error: 'Invalid request' }, { status: 400 });
  }
}
