'use client';
import { useRef, useState } from 'react';
import { family, memory } from '../shared/fixtures';

type Which = 'memories' | 'family';

/** Two side tabs. Each opens behind a pair of vault doors. */
export function Vaults() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [which, setWhich] = useState<Which | null>(null);

  function open(next: Which) {
    setWhich(next);
    dialog.current?.showModal();
  }

  return (
    <>
      <button type="button" className="tab left" onClick={() => open('memories')}>VAULT</button>
      <button type="button" className="tab right" onClick={() => open('family')}>FAMILY</button>
      <dialog ref={dialog} className="vault" onClose={() => setWhich(null)} aria-label={which === 'family' ? 'My family' : 'My memories'}>
        {which && (
          <div className="vault-body" key={which}>
            <button type="button" className="button" onClick={() => dialog.current?.close()}>Close</button>
            {which === 'memories' ? (
              <>
                <h2>{memory.person}, {memory.relationship}</h2>
                <img src={memory.photoSrc} alt={memory.photoAlt} />
                <p>{memory.story}</p>
              </>
            ) : (
              <>
                <h2>My family</h2>
                <ul className="people">
                  {family.map((p) => <li key={p.name}><strong>{p.name}</strong><br />{p.relationship}</li>)}
                </ul>
              </>
            )}
            <span className="door door-left" aria-hidden="true" />
            <span className="door door-right" aria-hidden="true" />
            <span className="wheel" aria-hidden="true">✳</span>
          </div>
        )}
      </dialog>
    </>
  );
}
