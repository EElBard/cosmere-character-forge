import type { Metadata, Viewport } from 'next';
import { Cinzel, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { AppProviders } from '@/components/providers/AppProviders';
import { isClerkEnabled } from '@/lib/clerkConfig';

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Cosmere Character Forge — Mistborn RPG Character Builder & Live Sheet',
  description:
    'Build any Cosmere RPG Mistborn character at any level with zero prior rules knowledge. Interactive tabletop play sheet, Allomancy & Feruchemy tracker, Plot Die roller, printable PDF export, and instant share links.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#11151b',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const clerkEnabled = isClerkEnabled();
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${cinzel.variable} ${jakarta.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body>
        <AppProviders clerkEnabled={clerkEnabled}>{children}</AppProviders>
      </body>
    </html>
  );
}
