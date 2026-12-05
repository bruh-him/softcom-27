import type { Metadata, Viewport } from 'next';
import { Fraunces } from 'next/font/google';
import type { ReactNode } from 'react';
import { NativeBridge } from '../components/NativeBridge';
import { ServiceWorker } from '../components/ServiceWorker';
import { SiteChrome } from '../components/SiteChrome';
import '@fontsource/atkinson-hyperlegible/400.css';
import '@fontsource/atkinson-hyperlegible/700.css';
import './globals.css';
import './desktop.css';
import './login.css';
import './outline.css';

// Headings only. Reading text stays in Atkinson Hyperlegible, which is made to be easy to read.
const display = Fraunces({ subsets: ['latin'], variable: '--font-display' });

export const metadata: Metadata = {
  title: 'My Helper',
  description: 'Family memories, daily tasks, your things and the way home.',
  manifest: '/manifest.webmanifest',
  icons: { icon: '/icons/icon-192.png', apple: '/icons/icon-192.png' },
};
export const viewport: Viewport = { themeColor: '#f5f8fc', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={display.variable}>
      <body>
        <SiteChrome>{children}</SiteChrome>
        <ServiceWorker />
        <NativeBridge />
      </body>
    </html>
  );
}
