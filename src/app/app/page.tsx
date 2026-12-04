import Link from 'next/link';
import { SetupLink } from '../../components/SetupLink';

export default function Home() {
  return (
    <>
      <h1>My Helper</h1>
      <Link className="button" href="/app/memories/">My memories</Link>
      <Link className="button" href="/app/routine/">My routine</Link>
      <SetupLink />
    </>
  );
}
