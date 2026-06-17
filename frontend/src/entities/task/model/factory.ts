import type { Task, TaskDraft } from './types';

export function createTask(draft: TaskDraft): Task {
  const now = new Date().toISOString();

  return {
    id: crypto.randomUUID(),
    title: draft.title.trim(),
    note: draft.note.trim(),
    time: draft.time,
    priority: draft.priority,
    completed: false,
    createdAt: now,
    updatedAt: now,
  };
}

export function emptyTaskDraft(): TaskDraft {
  return {
    title: '',
    note: '',
    time: '',
    priority: 'medium',
  };
}
