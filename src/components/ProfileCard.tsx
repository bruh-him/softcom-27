'use client';
import QRCode from 'qrcode';
import { useEffect, useState } from 'react';
import { profile } from '../shared/fixtures';

// A fixed public address, so the code also works when shown inside the Android app.
const ID_PAGE = 'https://softcom-27.vercel.app/id/';

/** The photo flips to a QR code. The details sit after "#", which browsers do not send to the server. */
export function ProfileCard() {
  const [flipped, setFlipped] = useState(false);
  const [qr, setQr] = useState('');

  useEffect(() => {
    const details = new URLSearchParams({ n: profile.firstName, c: profile.contactName, p: profile.contactPhone });
    QRCode.toDataURL(`${ID_PAGE}#${details}`, { width: 480, margin: 2 }).then(setQr).catch(() => setQr(''));
  }, []);

  return (
    <div className="profile">
      <button type="button" className={flipped ? 'flip flipped' : 'flip'} onClick={() => setFlipped(!flipped)}
        aria-label={flipped ? 'Show my photo' : 'Show my QR code'}>
        <span className="face" aria-hidden={flipped}><img src={profile.photoSrc} alt={profile.photoAlt} /></span>
        <span className="face back-face" aria-hidden={!flipped}>
          {qr ? <img src={qr} alt="QR code with my name and family contact" /> : 'QR code unavailable'}
        </span>
      </button>
      <p className="flip-hint">{flipped ? 'Scan to help me. Tap for photo.' : 'Tap photo for my QR code'}</p>
    </div>
  );
}
