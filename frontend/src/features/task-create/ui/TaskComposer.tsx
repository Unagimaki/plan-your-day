import { Plus } from 'lucide-react';
import type { FormEvent } from 'react';
import { useState } from 'react';
import { emptyTaskDraft, type TaskDraft, type TaskPriority } from '../../../entities/task';
import { SegmentedControl } from '../../../shared/ui/SegmentedControl';

type TaskComposerProps = {
  onSubmit: (draft: TaskDraft) => void;
};

const priorityOptions: { value: TaskPriority; label: string }[] = [
  { value: 'low', label: 'Низкий' },
  { value: 'medium', label: 'Обычный' },
  { value: 'high', label: 'Важный' },
];

export function TaskComposer({ onSubmit }: TaskComposerProps) {
  const [draft, setDraft] = useState<TaskDraft>(() => emptyTaskDraft());

  const canSubmit = draft.title.trim().length > 0;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!canSubmit) {
      return;
    }

    onSubmit(draft);
    setDraft(emptyTaskDraft());
  }

  return (
    <form className="task-composer" onSubmit={submit}>
      <div className="form-grid">
        <label className="field field-title">
          <span>Дело</span>
          <input
            value={draft.title}
            placeholder="Например, подготовить отчет"
            onChange={(event) => setDraft((current) => ({ ...current, title: event.target.value }))}
          />
        </label>
        <label className="field field-time">
          <span>Время</span>
          <input
            type="time"
            value={draft.time}
            onChange={(event) => setDraft((current) => ({ ...current, time: event.target.value }))}
          />
        </label>
      </div>
      <label className="field">
        <span>Заметка</span>
        <textarea
          value={draft.note}
          rows={3}
          placeholder="Контекст, адрес, ссылка или результат"
          onChange={(event) => setDraft((current) => ({ ...current, note: event.target.value }))}
        />
      </label>
      <div className="composer-actions">
        <SegmentedControl
          value={draft.priority}
          options={priorityOptions}
          onChange={(priority) => setDraft((current) => ({ ...current, priority }))}
        />
        <button className="primary-button" type="submit" disabled={!canSubmit}>
          <Plus size={18} />
          Добавить
        </button>
      </div>
    </form>
  );
}
