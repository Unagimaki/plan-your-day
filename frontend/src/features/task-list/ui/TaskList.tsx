import { Check, Clock3, CornerUpLeft, Trash2 } from 'lucide-react';
import type { Task, TaskPriority } from '../../../entities/task';
import { IconButton } from '../../../shared/ui/IconButton';

type TaskListProps = {
  tasks: Task[];
  onToggle: (taskId: string) => void;
  onRemove: (taskId: string) => void;
  onMoveToInbox: (taskId: string) => void;
};

const priorityLabel: Record<TaskPriority, string> = {
  low: 'Низкий',
  medium: 'Обычный',
  high: 'Важный',
};

export function TaskList({ tasks, onToggle, onRemove, onMoveToInbox }: TaskListProps) {
  if (tasks.length === 0) {
    return <div className="empty-state">На этот день пока нет дел.</div>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <article className={`task-card priority-${task.priority}`} key={task.id}>
          <button
            className={`task-check ${task.completed ? 'is-completed' : ''}`}
            type="button"
            aria-label={task.completed ? 'Вернуть дело в работу' : 'Отметить выполненным'}
            title={task.completed ? 'Вернуть в работу' : 'Отметить выполненным'}
            onClick={() => onToggle(task.id)}
          >
            {task.completed && <Check size={16} />}
          </button>
          <div className="task-content">
            <div className="task-meta">
              {task.time && (
                <span className="time-badge">
                  <Clock3 size={14} />
                  {task.time}
                </span>
              )}
              <span className="priority-badge">{priorityLabel[task.priority]}</span>
            </div>
            <h3>{task.title}</h3>
            {task.note && <p>{task.note}</p>}
          </div>
          <div className="task-actions">
            <IconButton label="Перенести в общий список" onClick={() => onMoveToInbox(task.id)}>
              <CornerUpLeft size={16} />
            </IconButton>
            <IconButton label="Удалить дело" onClick={() => onRemove(task.id)}>
              <Trash2 size={16} />
            </IconButton>
          </div>
        </article>
      ))}
    </div>
  );
}
