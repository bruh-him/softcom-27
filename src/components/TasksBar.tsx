import { Bell } from 'lucide-react';
import Link from 'next/link';

export function TasksBar() {
  return (
    <div className="tasks-bar">
      <h2>TASKS</h2>
      <Link href="/app/setup/" aria-label="Reminder settings"><Bell aria-hidden="true" fill="currentColor" /></Link>
    </div>
  );
}
