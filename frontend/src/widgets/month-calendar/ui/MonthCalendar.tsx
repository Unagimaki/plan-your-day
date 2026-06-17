import { ChevronLeft, ChevronRight, Dot } from 'lucide-react';
import { useState, type DragEvent } from 'react';
import { addMonths, buildCalendarMonth, formatMonth, weekDays } from '../../../shared/lib/date';
import { IconButton } from '../../../shared/ui/IconButton';

type DateStats = {
  total: number;
  completed: number;
  hasNote: boolean;
};

type MonthCalendarProps = {
  viewDate: Date;
  selectedDate: string;
  statsByDate: Record<string, DateStats>;
  onViewDateChange: (date: Date) => void;
  onSelectDate: (date: string) => void;
  onTaskDrop: (date: string, taskId: string) => void;
};

export function MonthCalendar({
  viewDate,
  selectedDate,
  statsByDate,
  onViewDateChange,
  onSelectDate,
  onTaskDrop,
}: MonthCalendarProps) {
  const cells = buildCalendarMonth(viewDate);
  const [dragOverDate, setDragOverDate] = useState<string | null>(null);

  function dragOverDay(event: DragEvent<HTMLButtonElement>, date: string) {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    setDragOverDate(date);
  }

  function leaveDay(event: DragEvent<HTMLButtonElement>, date: string) {
    const nextTarget = event.relatedTarget;

    if (nextTarget instanceof Node && event.currentTarget.contains(nextTarget)) {
      return;
    }

    setDragOverDate((current) => (current === date ? null : current));
  }

  function dropOnDay(event: DragEvent<HTMLButtonElement>, date: string) {
    event.preventDefault();

    const taskId =
      event.dataTransfer.getData('application/x-plan-task') ||
      event.dataTransfer.getData('text/plain');

    if (taskId) {
      onTaskDrop(date, taskId);
    }

    setDragOverDate(null);
  }

  return (
    <section className="calendar-panel" aria-label="Календарь месяца">
      <div className="calendar-toolbar">
        <IconButton label="Предыдущий месяц" onClick={() => onViewDateChange(addMonths(viewDate, -1))}>
          <ChevronLeft size={20} />
        </IconButton>
        <h2>{formatMonth(viewDate)}</h2>
        <IconButton label="Следующий месяц" onClick={() => onViewDateChange(addMonths(viewDate, 1))}>
          <ChevronRight size={20} />
        </IconButton>
      </div>

      <div className="week-row">
        {weekDays.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>

      <div className="month-grid">
        {cells.map((cell) => {
          const stats = statsByDate[cell.date];
          const progress = stats?.total ? `${stats.completed}/${stats.total}` : '';

          return (
            <button
              className={[
                'day-cell',
                cell.isCurrentMonth ? '' : 'is-muted',
                cell.isWeekend ? 'is-weekend' : '',
                cell.isToday ? 'is-today' : '',
                cell.date === dragOverDate ? 'is-drag-over' : '',
                cell.date === selectedDate ? 'is-selected' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              key={cell.date}
              type="button"
              onClick={() => onSelectDate(cell.date)}
              onDragOver={(event) => dragOverDay(event, cell.date)}
              onDragLeave={(event) => leaveDay(event, cell.date)}
              onDrop={(event) => dropOnDay(event, cell.date)}
            >
              <span className="day-number">{cell.dayOfMonth}</span>
              <span className="day-indicators">
                {stats?.hasNote && <Dot size={22} />}
                {progress && <span className="day-progress">{progress}</span>}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
