import { CalendarEvent, RecurrenceType } from '@/types/event';

export function generateRecurringEvents(
  baseEvent: CalendarEvent,
  endDate: string
): CalendarEvent[] {
  if (!baseEvent.recurrence || baseEvent.recurrence === 'none') {
    return [baseEvent];
  }

  const events: CalendarEvent[] = [baseEvent];
  const startDate = new Date(baseEvent.date);
  const end = new Date(endDate);
  let currentDate = new Date(startDate);

  while (currentDate < end) {
    if (baseEvent.recurrence === 'weekly') {
      currentDate = new Date(currentDate);
      currentDate.setDate(currentDate.getDate() + 7);
    } else if (baseEvent.recurrence === 'monthly') {
      currentDate = new Date(currentDate);
      currentDate.setMonth(currentDate.getMonth() + 1);
    }

    if (currentDate <= end) {
      const year = currentDate.getFullYear();
      const month = String(currentDate.getMonth() + 1).padStart(2, '0');
      const day = String(currentDate.getDate()).padStart(2, '0');
      const dateStr = `${year}-${month}-${day}`;

      events.push({
        ...baseEvent,
        id: `${baseEvent.id}-${dateStr}`,
        date: dateStr,
        parentEventId: baseEvent.id,
      });
    }
  }

  return events;
}

export function flattenRecurringEvents(events: CalendarEvent[]): CalendarEvent[] {
  const flatEvents: CalendarEvent[] = [];

  events.forEach((event) => {
    if (event.recurrence && event.recurrence !== 'none' && event.recurrenceEndDate) {
      const recurring = generateRecurringEvents(event, event.recurrenceEndDate);
      flatEvents.push(...recurring);
    } else {
      flatEvents.push(event);
    }
  });

  return flatEvents;
}

export function getDefaultRecurrenceEndDate(startDate: string, recurrence: RecurrenceType): string {
  if (recurrence === 'none') {
    return startDate;
  }

  const date = new Date(startDate);
  
  if (recurrence === 'weekly') {
    date.setMonth(date.getMonth() + 3);
  } else if (recurrence === 'monthly') {
    date.setMonth(date.getMonth() + 6);
  }

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  
  return `${year}-${month}-${day}`;
}
