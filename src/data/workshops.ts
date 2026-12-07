import type { WorkshopEvent } from '@/types';

export const workshopCategories = [
  'Faculty Development Programmes',
  'Academic Sessions',
  'Guest Lectures',
  'Finance Workshops',
  'Institutional Engagements',
] as const;

/**
 * Reusable faculty development & academic engagement dataset.
 * Remains empty until the client supplies approved institution names, dates, and descriptions.
 */
export const workshopEvents: WorkshopEvent[] = [];
