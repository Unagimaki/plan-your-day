import { CalendarPlus, Inbox, Trash2 } from 'lucide-react';
import type { Task, TaskDraft, TaskPriority } from '../../../entities/task';
import { TaskComposer } from '../../../features/task-create';
import { formatShortDate } from '../../../shared/lib/date';
import { IconButton } from '../../../shared/ui/IconButton';

type GeneralTasksProps = {
  tasks: Task[];
  selectedDate: string;
  onAddTask: (draft: TaskDraft) => void;
  onMoveToSelectedDay: (taskId: string) => void;
  onRemoveTask: (taskId: string) => void;
};

const priorityLabel: Record<TaskPriority, string> = {
  low: 'Низкий',
  medium: 'Обычный',
  high: 'Важный',
};

export function GeneralTasks({
  tasks,
  selectedDate,
  onAddTask,
  onMoveToSelectedDay,
  onRemoveTask,
}: GeneralTasksProps) {
  return (
    <section className="general-tasks" aria-label="Общий список дел">
      <div className="general-tasks-header">
        <div>
          <span className="date-chip">Общий список</span>
          <h2>Дела без даты</h2>
        </div>
        <div className="inbox-count">
          <Inbox size={16} />
          {tasks.length}
        </div>
      </div>

      <TaskComposer onSubmit={onAddTask} />

      {tasks.length === 0 ? (
        <div className="empty-state">Общий список пуст.</div>
      ) : (
        <div className="general-task-list">
          {tasks.map((task) => (
            <article className={`general-task-card priority-${task.priority}`} key={task.id}>
              <div className="task-content">
                <div className="task-meta">
                  {task.time && <span className="time-badge">{task.time}</span>}
                  <span className="priority-badge">{priorityLabel[task.priority]}</span>
                </div>
                <h3>{task.title}</h3>
                {task.note && <p>{task.note}</p>}
              </div>
              <div className="general-task-actions">
                <button className="move-button" type="button" onClick={() => onMoveToSelectedDay(task.id)}>
                  <CalendarPlus size={16} />
                  {formatShortDate(selectedDate)}
                </button>
                <IconButton label="Удалить дело" onClick={() => onRemoveTask(task.id)}>
                  <Trash2 size={17} />
                </IconButton>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
