import { useMemo, useState } from 'react';
import { usePlanner } from '../../../features/planner-storage';
import { toDateKey } from '../../../shared/lib/date';
import { AppHeader } from '../../../widgets/app-header';
import { DayPlanner } from '../../../widgets/day-planner';
import { GeneralTasks } from '../../../widgets/general-tasks';
import { MonthCalendar } from '../../../widgets/month-calendar';

export function PlannerPage() {
  const [selectedDate, setSelectedDate] = useState(() => toDateKey(new Date()));
  const [viewDate, setViewDate] = useState(() => new Date());
  const [isGeneralTasksCollapsed, setGeneralTasksCollapsed] = useState(false);
  const [isDayPlannerCollapsed, setDayPlannerCollapsed] = useState(false);
  const planner = usePlanner();
  const selectedDay = planner.getDayPlan(selectedDate);

  const totals = useMemo(() => {
    const days = Object.values(planner.state.days);

    return {
      plannedDays: days.filter((day) => day.tasks.length > 0 || day.note.trim().length > 0).length,
      totalTasks: days.reduce((sum, day) => sum + day.tasks.length, 0),
    };
  }, [planner.state.days]);

  function selectDate(date: string) {
    setSelectedDate(date);
    setViewDate(new Date(`${date}T00:00:00`));
  }

  return (
    <main className="app-shell">
      <AppHeader plannedDays={totals.plannedDays} totalTasks={totals.totalTasks} />
      <div
        className={[
          'planner-layout',
          isGeneralTasksCollapsed ? 'is-general-collapsed' : '',
          isDayPlannerCollapsed ? 'is-day-collapsed' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <MonthCalendar
          viewDate={viewDate}
          selectedDate={selectedDate}
          statsByDate={planner.statsByDate}
          onViewDateChange={setViewDate}
          onSelectDate={selectDate}
          onTaskDrop={(date, taskId) => {
            planner.moveInboxTaskToDay(date, taskId);
            selectDate(date);
          }}
        />
        <GeneralTasks
          tasks={planner.state.inboxTasks}
          onAddTask={planner.addInboxTask}
          onRemoveTask={planner.removeInboxTask}
          isCollapsed={isGeneralTasksCollapsed}
          onToggleCollapsed={() => setGeneralTasksCollapsed((value) => !value)}
        />
        <DayPlanner
          day={selectedDay}
          onAddTask={(draft) => planner.addTask(selectedDate, draft)}
          onToggleTask={(taskId) => planner.toggleTask(selectedDate, taskId)}
          onRemoveTask={(taskId) => planner.removeTask(selectedDate, taskId)}
          onMoveTaskToInbox={(taskId) => planner.moveDayTaskToInbox(selectedDate, taskId)}
          onNoteChange={(value) => planner.updateDayNote(selectedDate, value)}
          isCollapsed={isDayPlannerCollapsed}
          onToggleCollapsed={() => setDayPlannerCollapsed((value) => !value)}
        />
      </div>
    </main>
  );
}
