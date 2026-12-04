import Link from 'next/link';
import { HeaderLine } from '../../components/HeaderLine';
import { Icon } from '../../components/Icon';
import { ProfileCard } from '../../components/ProfileCard';
import { RoutineCard } from '../../components/RoutineCard';
import { SetupLink } from '../../components/SetupLink';
import { Vaults } from '../../components/Vaults';

export default function Home() {
  return (
    <>
      <HeaderLine />
      <ProfileCard />
      <Vaults />
      <h2>Today’s task</h2>
      <section className="tasks"><RoutineCard compact /></section>
      <Link className="button secondary" href="/app/setup/"><Icon name="bell" />Reminder settings</Link>
      <SetupLink />
    </>
  );
}
