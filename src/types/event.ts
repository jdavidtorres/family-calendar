export type RecurrenceType = 'none' | 'weekly' | 'monthly';

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  category: EventCategory;
  description?: string;
  recurrence?: RecurrenceType;
  recurrenceEndDate?: string;
  parentEventId?: string;
}

export type EventCategory = 'work' | 'school' | 'sports' | 'appointment' | 'celebration' | 'other';

export const EVENT_CATEGORIES: { value: EventCategory; label: string; color: string }[] = [
  { value: 'work', label: 'Work', color: 'oklch(0.55 0.12 195)' },
  { value: 'school', label: 'School', color: 'oklch(0.65 0.20 265)' },
  { value: 'sports', label: 'Sports', color: 'oklch(0.60 0.18 145)' },
  { value: 'appointment', label: 'Appointment', color: 'oklch(0.70 0.18 45)' },
  { value: 'celebration', label: 'Celebration', color: 'oklch(0.68 0.22 350)' },
  { value: 'other', label: 'Other', color: 'oklch(0.60 0.10 75)' },
];
