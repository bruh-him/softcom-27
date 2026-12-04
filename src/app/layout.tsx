import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { NativeBridge } from '../components/NativeBridge';
import { ServiceWorker } from '../components/ServiceWorker';
import '@fontsource/atkinson-hyperlegible/400.css';
import '@fontsource/atkinson-hyperlegible/700.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'My Helper',
  description: 'A familiar memory and one next step for today.',
  manifest: '/manifest.webmanifest',
  icons: { icon: '/icons/icon-192.png', apple: '/icons/icon-192.png' },
};
export const viewport: Viewport = { themeColor: '#f4f6f5', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main>{children}</main>
        <ServiceWorker />
        <NativeBridge />
      </body>
    </html>
  );
}
