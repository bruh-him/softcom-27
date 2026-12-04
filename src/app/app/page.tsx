import Link from 'next/link';
import { HeaderLine } from '../../components/HeaderLine';
import { ProfileCard } from '../../components/ProfileCard';
import { RoutineCard } from '../../components/RoutineCard';
import { SetupLink } from '../../components/SetupLink';
import { Vaults } from '../../components/Vaults';

export default function Home() {
  return (
    <div className="home">
      <h1 className="sr-only">My Helper</h1>
      <HeaderLine />
      <div className="stage">
        <Vaults />
        <ProfileCard />
      </div>
      <div className="tasks-bar">
        <h2>TASKS</h2>
        <Link href="/app/setup/" aria-label="Reminders">🔔</Link>
      </div>
      <section className="tasks"><RoutineCard compact /></section>
      <SetupLink />
    </div>
  );
}
