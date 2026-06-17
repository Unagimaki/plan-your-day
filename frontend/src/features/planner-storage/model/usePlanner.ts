import { useCallback, useEffect, useMemo, useState } from 'react';
import { createDayPlan, type DayPlan, type PlannerState } from '../../../entities/day';
import { createTask, type Task, type TaskDraft } from '../../../entities/task';
import { readJson, writeJson } from '../../../shared/lib/localStorage';

const STORAGE_KEY = 'plan-your-day:v1';

const initialState: PlannerState = {
  days: {},
  inboxTasks: [],
};

export function usePlanner() {
  const [state, setState] = useState<PlannerState>(() => normalizeState(readJson(STORAGE_KEY, initialState)));

  useEffect(() => {
    writeJson(STORAGE_KEY, state);
  }, [state]);

  const getDayPlan = useCallback(
    (date: string): DayPlan => state.days[date] ?? createDayPlan(date),
    [state.days],
  );

  const upsertDay = useCallback((date: string, updater: (day: DayPlan) => DayPlan) => {
    setState((current) => {
      const currentDay = current.days[date] ?? createDayPlan(date);
      const nextDay = updater(currentDay);

      return {
        ...current,
        days: {
          ...current.days,
          [date]: nextDay,
        },
      };
    });
  }, []);

  const addTask = useCallback(
    (date: string, draft: TaskDraft) => {
      upsertDay(date, (day) => ({
        ...day,
        tasks: [...day.tasks, createTask(draft)].sort(sortTasks),
      }));
    },
    [upsertDay],
  );

  const toggleTask = useCallback(
    (date: string, taskId: string) => {
      upsertDay(date, (day) => ({
        ...day,
        tasks: day.tasks.map((task) =>
          task.id === taskId
            ? { ...task, completed: !task.completed, updatedAt: new Date().toISOString() }
            : task,
        ),
      }));
    },
    [upsertDay],
  );

  const removeTask = useCallback(
    (date: string, taskId: string) => {
      upsertDay(date, (day) => ({
        ...day,
        tasks: day.tasks.filter((task) => task.id !== taskId),
      }));
    },
    [upsertDay],
  );

  const addInboxTask = useCallback((draft: TaskDraft) => {
    setState((current) => ({
      ...current,
      inboxTasks: [...current.inboxTasks, createTask(draft)].sort(sortTasks),
    }));
  }, []);

  const removeInboxTask = useCallback((taskId: string) => {
    setState((current) => ({
      ...current,
      inboxTasks: current.inboxTasks.filter((task) => task.id !== taskId),
    }));
  }, []);

  const moveInboxTaskToDay = useCallback(
    (date: string, taskId: string) => {
      setState((current) => {
        const task = current.inboxTasks.find((item) => item.id === taskId);

        if (!task) {
          return current;
        }

        const currentDay = current.days[date] ?? createDayPlan(date);
        const movedTask = {
          ...task,
          completed: false,
          updatedAt: new Date().toISOString(),
        };

        return {
          ...current,
          days: {
            ...current.days,
            [date]: {
              ...currentDay,
              tasks: [...currentDay.tasks, movedTask].sort(sortTasks),
            },
          },
          inboxTasks: current.inboxTasks.filter((item) => item.id !== taskId),
        };
      });
    },
    [],
  );

  const moveDayTaskToInbox = useCallback((date: string, taskId: string) => {
    setState((current) => {
      const currentDay = current.days[date];
      const task = currentDay?.tasks.find((item) => item.id === taskId);

      if (!currentDay || !task) {
        return current;
      }

      const movedTask = {
        ...task,
        completed: false,
        updatedAt: new Date().toISOString(),
      };

      return {
        ...current,
        days: {
          ...current.days,
          [date]: {
            ...currentDay,
            tasks: currentDay.tasks.filter((item) => item.id !== taskId),
          },
        },
        inboxTasks: [...current.inboxTasks, movedTask].sort(sortTasks),
      };
    });
  }, []);

  const updateDayNote = useCallback(
    (date: string, note: string) => {
      upsertDay(date, (day) => ({
        ...day,
        note,
      }));
    },
    [upsertDay],
  );

  const statsByDate = useMemo(() => {
    return Object.fromEntries(
      Object.values(state.days).map((day) => [
        day.date,
        {
          total: day.tasks.length,
          completed: day.tasks.filter((task) => task.completed).length,
          hasNote: day.note.trim().length > 0,
        },
      ]),
    );
  }, [state.days]);

  return {
    state,
    getDayPlan,
    addTask,
    toggleTask,
    removeTask,
    addInboxTask,
    removeInboxTask,
    moveInboxTaskToDay,
    moveDayTaskToInbox,
    updateDayNote,
    statsByDate,
  };
}

function normalizeState(state: Partial<PlannerState>): PlannerState {
  return {
    days: state.days ?? {},
    inboxTasks: state.inboxTasks ?? [],
  };
}

function sortTasks(a: Task, b: Task): number {
  if (!a.time && !b.time) {
    return a.createdAt.localeCompare(b.createdAt);
  }

  if (!a.time) {
    return 1;
  }

  if (!b.time) {
    return -1;
  }

  return a.time.localeCompare(b.time);
}
