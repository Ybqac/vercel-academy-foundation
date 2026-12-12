import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import type { ReactNode } from 'react';

import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BLOG_URL ?? 'http://localhost:3001'
  ),
  title: {
    default: 'ACME Blog',
    template: '%s · ACME Blog',
  },
  description: 'Notes from ACME on product, engineering, and design.',
  openGraph: {
    type: 'website',
    siteName: 'ACME Blog',
    title: 'ACME Blog',
    description: 'Notes from ACME on product, engineering, and design.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ACME Blog',
    description: 'Notes from ACME on product, engineering, and design.',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
