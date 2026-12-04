import Link from 'next/link';

export default function Home() {
  return (
    <>
      <h1>My Helper</h1>
      <Link className="button" href="/app/memories/">My memories</Link>
      <Link className="button" href="/app/routine/">My routine</Link>
      <Link className="back" href="/">Install and download</Link>
    </>
  );
}
