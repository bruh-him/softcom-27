import Link from 'next/link';
import { Onboarding } from '../../../components/Onboarding';

export default function Setup() {
  return (
    <>
      <Link className="back" href="/app/">Home</Link>
      <h1>Your usual day</h1>
      <Onboarding />
    </>
  );
}
