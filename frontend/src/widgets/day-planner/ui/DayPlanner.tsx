import { CheckCircle2, ChevronLeft, ChevronRight, ListTodo } from 'lucide-react';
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
  onMoveTaskToInbox: (taskId: string) => void;
  onNoteChange: (value: string) => void;
  isCollapsed: boolean;
  onToggleCollapsed: () => void;
};

export function DayPlanner({
  day,
  onAddTask,
  onToggleTask,
  onRemoveTask,
  onMoveTaskToInbox,
  onNoteChange,
  isCollapsed,
  onToggleCollapsed,
}: DayPlannerProps) {
  const completed = day.tasks.filter((task) => task.completed).length;

  return (
    <section className={`day-planner ${isCollapsed ? 'is-collapsed' : ''}`} aria-label="План выбранного дня">
      <div className="day-header">
        <div>
          <span className="date-chip">{formatShortDate(day.date)}</span>
          <h2>{formatDayHeader(day.date)}</h2>
        </div>
        <div className="widget-header-actions">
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
          <button
            className="collapse-button"
            type="button"
            aria-label={isCollapsed ? 'Развернуть план дня' : 'Свернуть план дня'}
            title={isCollapsed ? 'Развернуть' : 'Свернуть'}
            onClick={onToggleCollapsed}
          >
            {isCollapsed ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
          </button>
        </div>
      </div>

      {!isCollapsed && (
        <>
          <DayNote value={day.note} onChange={onNoteChange} />
          <TaskComposer onSubmit={onAddTask} />
          <TaskList
            tasks={day.tasks}
            onToggle={onToggleTask}
            onRemove={onRemoveTask}
            onMoveToInbox={onMoveTaskToInbox}
          />
        </>
      )}
    </section>
  );
}
