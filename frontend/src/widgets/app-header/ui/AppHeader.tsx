import { CalendarDays } from 'lucide-react';

type AppHeaderProps = {
  plannedDays: number;
  totalTasks: number;
};

export function AppHeader({ plannedDays, totalTasks }: AppHeaderProps) {
  return (
    <header className="app-header">
      <div className="brand">
        <div className="brand-mark">
          <CalendarDays size={26} />
        </div>
        <div>
          <h1>Plan Your Day</h1>
          <p>Локальный календарь планов</p>
        </div>
      </div>
      <div className="summary-strip">
        <div>
          <strong>{plannedDays}</strong>
          <span>дней</span>
        </div>
        <div>
          <strong>{totalTasks}</strong>
          <span>дел</span>
        </div>
      </div>
    </header>
  );
}
