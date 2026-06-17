import { ChevronLeft, ChevronRight, GripVertical, Inbox, Trash2 } from 'lucide-react';
import { useState, type DragEvent } from 'react';
import type { Task, TaskDraft, TaskPriority } from '../../../entities/task';
import { TaskComposer } from '../../../features/task-create';
import { IconButton } from '../../../shared/ui/IconButton';

type GeneralTasksProps = {
  tasks: Task[];
  onAddTask: (draft: TaskDraft) => void;
  onRemoveTask: (taskId: string) => void;
  isCollapsed: boolean;
  onToggleCollapsed: () => void;
};

const priorityLabel: Record<TaskPriority, string> = {
  low: 'Низкий',
  medium: 'Обычный',
  high: 'Важный',
};

export function GeneralTasks({
  tasks,
  onAddTask,
  onRemoveTask,
  isCollapsed,
  onToggleCollapsed,
}: GeneralTasksProps) {
  const [draggingTaskId, setDraggingTaskId] = useState<string | null>(null);

  function startDragging(event: DragEvent<HTMLElement>, taskId: string) {
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('application/x-plan-task', taskId);
    event.dataTransfer.setData('text/plain', taskId);
    setDraggingTaskId(taskId);
  }

  return (
    <section className={`general-tasks ${isCollapsed ? 'is-collapsed' : ''}`} aria-label="Общий список дел">
      <div className="general-tasks-header">
        <div>
          <span className="date-chip">Общий список</span>
          <h2>Дела без даты</h2>
        </div>
        <div className="widget-header-actions">
          <div className="inbox-count">
            <Inbox size={16} />
            {tasks.length}
          </div>
          <button
            className="collapse-button"
            type="button"
            aria-label={isCollapsed ? 'Развернуть общий список' : 'Свернуть общий список'}
            title={isCollapsed ? 'Развернуть' : 'Свернуть'}
            onClick={onToggleCollapsed}
          >
            {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>
      </div>

      {!isCollapsed && (
        <>
          <TaskComposer onSubmit={onAddTask} />

          {tasks.length === 0 ? (
            <div className="empty-state">Общий список пуст.</div>
          ) : (
            <div className="general-task-list">
              {tasks.map((task) => (
                <article
                  className={[
                    'general-task-card',
                    `priority-${task.priority}`,
                    draggingTaskId === task.id ? 'is-dragging' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  draggable
                  key={task.id}
                  onDragStart={(event) => startDragging(event, task.id)}
                  onDragEnd={() => setDraggingTaskId(null)}
                >
                  <div className="drag-grip" aria-hidden="true">
                    <GripVertical size={18} />
                  </div>
                  <div className="task-content">
                    <div className="task-meta">
                      {task.time && <span className="time-badge">{task.time}</span>}
                      <span className="priority-badge">{priorityLabel[task.priority]}</span>
                    </div>
                    <h3>{task.title}</h3>
                    {task.note && <p>{task.note}</p>}
                  </div>
                  <div className="general-task-actions">
                    <IconButton label="Удалить дело" onClick={() => onRemoveTask(task.id)}>
                      <Trash2 size={17} />
                    </IconButton>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
