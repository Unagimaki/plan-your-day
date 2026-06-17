type DayNoteProps = {
  value: string;
  onChange: (value: string) => void;
};

export function DayNote({ value, onChange }: DayNoteProps) {
  return (
    <label className="field day-note">
      <span>Заметка дня</span>
      <textarea
        value={value}
        rows={4}
        placeholder="Главный фокус, ограничения или важные напоминания"
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}
