import { HomeStage } from '../../components/HomeStage';
import { HeaderLine } from '../../components/HeaderLine';
import { RoutineCard } from '../../components/RoutineCard';
import { SetupLink } from '../../components/SetupLink';
import { TasksBar } from '../../components/TasksBar';

export default function Home() {
  return (
    <div className="home">
      <h1 className="sr-only">My Helper</h1>
      <HeaderLine />
      <HomeStage />
      <TasksBar />
      <section className="tasks" aria-label="Today’s tasks"><RoutineCard compact /></section>
      <SetupLink />
    </div>
  );
}
