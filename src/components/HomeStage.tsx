'use client';
import { Images, RefreshCw, UserRound, Users, Vault, X } from 'lucide-react';
import QRCode from 'qrcode';
import { useEffect, useRef, useState } from 'react';
import { family, memory, profile } from '../shared/fixtures';

// A fixed public address, so the code also works when shown inside the Android app.
const ID_PAGE = 'https://softcom-27.vercel.app/id/';

type Which = 'memories' | 'family';

/** The middle of the sketch: VAULT tab, flipping profile card, and the Family / Me (QR) column. */
export function HomeStage() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [which, setWhich] = useState<Which | null>(null);
  const [flipped, setFlipped] = useState(false);
  const [qr, setQr] = useState('');

  useEffect(() => {
    // The details sit after "#", which browsers do not send to the server.
    const details = new URLSearchParams({ n: profile.firstName, c: profile.contactName, p: profile.contactPhone });
    QRCode.toDataURL(`${ID_PAGE}#${details}`, { width: 480, margin: 2 }).then(setQr).catch(() => setQr(''));
  }, []);

  function open(next: Which) {
    setWhich(next);
    dialog.current?.showModal();
  }
  const flip = () => setFlipped((f) => !f);

  return (
    <div className="stage">
      <button type="button" className="vault-tab" onClick={() => open('memories')} aria-label="Open my memories vault">
        <Vault aria-hidden="true" /><span>VAULT</span>
      </button>

      <button type="button" className={flipped ? 'flip flipped' : 'flip'} onClick={flip}
        aria-label={flipped ? 'Show my picture' : 'Show my QR code'}>
        <span className="face" aria-hidden={flipped}>
          <UserRound className="avatar" aria-hidden="true" />
          <strong>{profile.firstName}</strong>
        </span>
        <span className="face back-face" aria-hidden={!flipped}>
          {qr ? <img src={qr} alt="QR code with my name and family contact" /> : 'QR code unavailable'}
        </span>
      </button>

      <div className="side">
        <button type="button" className="side-family" onClick={() => open('family')}>
          <Users aria-hidden="true" />Family
        </button>
        <button type="button" className="side-flip" onClick={flip}>
          <span className="round"><RefreshCw aria-hidden="true" /></span>{flipped ? 'Photo' : 'Me (QR)'}
        </button>
      </div>

      <dialog ref={dialog} className="vault" onClose={() => setWhich(null)} aria-label={which === 'family' ? 'My family' : 'My memories'}>
        {which && (
          <div className="vault-body" key={which}>
            <div className="vault-head">
              <h2>{which === 'family' ? <Users aria-hidden="true" /> : <Images aria-hidden="true" />}{which === 'family' ? 'My family' : 'My memories'}</h2>
              <button type="button" onClick={() => dialog.current?.close()} aria-label="Close"><X aria-hidden="true" /></button>
            </div>
            {which === 'memories' ? (
              <>
                <img src={memory.photoSrc} alt={memory.photoAlt} />
                <h3>{memory.person}, {memory.relationship}</h3>
                <p>{memory.story}</p>
              </>
            ) : (
              <ul className="people">
                {family.map((p) => (
                  <li key={p.name}><span className="initial" aria-hidden="true">{p.name[0]}</span><span><strong>{p.name}</strong><br />{p.relationship}</span></li>
                ))}
              </ul>
            )}
            <span className="door door-left" aria-hidden="true" />
            <span className="door door-right" aria-hidden="true" />
            <span className="wheel" aria-hidden="true"><Vault /></span>
          </div>
        )}
      </dialog>
    </div>
  );
}
