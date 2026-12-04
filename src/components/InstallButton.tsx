'use client';
import { useEffect, useState } from 'react';

type InstallPrompt = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

export function InstallButton() {
  const [offer, setOffer] = useState<InstallPrompt | null>(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(display-mode: standalone)').matches) setInstalled(true);
    const onOffer = (event: Event) => { event.preventDefault(); setOffer(event as InstallPrompt); };
    const onInstalled = () => { setInstalled(true); setOffer(null); };
    window.addEventListener('beforeinstallprompt', onOffer);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onOffer);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  if (installed) return <p>My Helper is installed on this device.</p>;
  if (offer) {
    return (
      <button className="button secondary" onClick={async () => { await offer.prompt(); await offer.userChoice; setOffer(null); }}>
        Install on this device
      </button>
    );
  }
  return (
    <ul>
      <li>Android (Chrome): open the menu, then choose “Install app” or “Add to Home screen”.</li>
      <li>iPhone (Safari): tap Share, then “Add to Home Screen”.</li>
    </ul>
  );
}
