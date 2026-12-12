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
    process.env.NEXT_PUBLIC_WEB_URL ?? 'http://localhost:3000'
  ),
  title: {
    default: 'ACME Corporation',
    template: '%s · ACME',
  },
  description:
    'ACME designs and builds software, cloud, and data products for teams worldwide.',
  openGraph: {
    type: 'website',
    siteName: 'ACME Corporation',
    title: 'ACME Corporation',
    description:
      'ACME designs and builds software, cloud, and data products for teams worldwide.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ACME Corporation',
    description:
      'ACME designs and builds software, cloud, and data products for teams worldwide.',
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
