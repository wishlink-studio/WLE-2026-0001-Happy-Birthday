export async function sendBirthdayTelegramAlert(payload: {
  eventType: 'rsvp' | 'birthday_wish';
  title: string;
  message?: string;
  details?: Record<string, string | number | boolean | undefined>;
}): Promise<{ ok: boolean; delivered?: boolean }> {
  try {
    const res = await fetch('/api/notify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return { ok: false };
    return (await res.json()) as { ok: boolean; delivered?: boolean };
  } catch {
    return { ok: false };
  }
}
