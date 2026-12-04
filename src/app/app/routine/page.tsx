import Link from 'next/link';
import { ReminderSettings } from '../../../components/ReminderSettings';
import { RoutineCard } from '../../../components/RoutineCard';

export default function RoutinePage() {
  return (
    <>
      <Link className="back" href="/app/">Home</Link>
      <RoutineCard />
      <ReminderSettings />
    </>
  );
}
