import Link from 'next/link';
import { RoutineCard } from '../../../components/RoutineCard';

export default function RoutinePage() {
  return (
    <>
      <Link className="back" href="/app/">Home</Link>
      <RoutineCard />
    </>
  );
}
