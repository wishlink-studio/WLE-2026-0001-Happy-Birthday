import type { Metadata } from 'next';
import { BIRTHDAY_CONFIG } from '@/config/birthday.config';
import './globals.css';

export const metadata: Metadata = {
  title: `Happy Birthday ${BIRTHDAY_CONFIG.nameEn} (${BIRTHDAY_CONFIG.nameMy}) — WishLink Events`,
  description:
    'Luxury Rose-Gold & Midnight Velvet interactive Happy Birthday celebration website crafted by WishLink Events (WishLink Studio).',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="my">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Noto+Sans+Myanmar:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased selection:bg-rose-400/35 selection:text-white">
        {children}
      </body>
    </html>
  );
}
