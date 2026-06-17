import type { Task } from '../../task';

export type DayPlan = {
  date: string;
  tasks: Task[];
  note: string;
};

export type PlannerState = {
  days: Record<string, DayPlan>;
  inboxTasks: Task[];
};
