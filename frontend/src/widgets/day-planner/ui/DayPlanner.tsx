import { CheckCircle2, ListTodo } from 'lucide-react';
import type { DayPlan } from '../../../entities/day';
import type { TaskDraft } from '../../../entities/task';
import { DayNote } from '../../../features/day-note';
import { TaskComposer } from '../../../features/task-create';
import { TaskList } from '../../../features/task-list';
import { formatDayHeader, formatShortDate } from '../../../shared/lib/date';

type DayPlannerProps = {
  day: DayPlan;
  onAddTask: (draft: TaskDraft) => void;
  onToggleTask: (taskId: string) => void;
  onRemoveTask: (taskId: string) => void;
  onNoteChange: (value: string) => void;
};

export function DayPlanner({
  day,
  onAddTask,
  onToggleTask,
  onRemoveTask,
  onNoteChange,
}: DayPlannerProps) {
  const completed = day.tasks.filter((task) => task.completed).length;

  return (
    <section className="day-planner" aria-label="План выбранного дня">
      <div className="day-header">
        <div>
          <span className="date-chip">{formatShortDate(day.date)}</span>
          <h2>{formatDayHeader(day.date)}</h2>
        </div>
        <div className="day-stats">
          <span>
            <ListTodo size={16} />
            {day.tasks.length}
          </span>
          <span>
            <CheckCircle2 size={16} />
            {completed}
          </span>
        </div>
      </div>

      <DayNote value={day.note} onChange={onNoteChange} />
      <TaskComposer onSubmit={onAddTask} />
      <TaskList tasks={day.tasks} onToggle={onToggleTask} onRemove={onRemoveTask} />
    </section>
  );
}
