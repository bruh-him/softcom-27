import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { Setup } from '../../../components/Setup';

export default function Page() {
  return (
    <>
      <Link className="back" href="/app/"><ChevronLeft aria-hidden="true" />Home</Link>
      <h1>Setup</h1>
      <Setup />
    </>
  );
}
