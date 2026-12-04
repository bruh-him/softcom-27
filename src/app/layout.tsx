import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { NativeBridge } from '../components/NativeBridge';
import { ServiceWorker } from '../components/ServiceWorker';
import '@fontsource/atkinson-hyperlegible/400.css';
import '@fontsource/atkinson-hyperlegible/700.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'My Helper',
  description: 'Family memories, daily tasks, your things and the way home.',
  manifest: '/manifest.webmanifest',
  icons: { icon: '/icons/icon-192.png', apple: '/icons/icon-192.png' },
};
export const viewport: Viewport = { themeColor: '#fefae0', width: 'device-width', initialScale: 1 };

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
