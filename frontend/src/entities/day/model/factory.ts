import type { DayPlan } from './types';

export function createDayPlan(date: string): DayPlan {
  return {
    date,
    tasks: [],
    note: '',
  };
}
