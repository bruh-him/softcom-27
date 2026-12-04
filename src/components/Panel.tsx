'use client';
import { X } from 'lucide-react';
import { useEffect, useRef, type ReactNode } from 'react';

/** A sheet that slides up from the bottom. Closes with the button, Escape or a tap outside. */
export function Panel({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (!dialog.current?.open) dialog.current?.showModal(); }, []);
  const close = () => dialog.current?.close();

  return (
    <dialog ref={dialog} className="sheet" onClose={onClose} onClick={(e) => e.target === e.currentTarget && close()} aria-label={title}>
      <div className="sheet-head">
        <h2>{title}</h2>
        <button type="button" className="icon-button" onClick={close} aria-label="Close"><X aria-hidden="true" /></button>
      </div>
      <div className="sheet-body">{children}</div>
    </dialog>
  );
}
