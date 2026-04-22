import { useState, useMemo } from 'react';
import { CalendarView } from '@/components/calendar/CalendarView';
import { EventDialog } from '@/components/calendar/EventDialog';
import { CategoryFilter } from '@/components/calendar/CategoryFilter';
import { useKV } from '@github/spark/hooks';
import { CalendarEvent, EventCategory } from '@/types/event';
import { flattenRecurringEvents } from '@/lib/recurring-events';
import { Calendar, Plus } from '@phosphor-icons/react';
import { Button } from '@/components/ui/button';

function App() {
  const [events, setEvents, deleteEvents] = useKV<CalendarEvent[]>('family-events', []);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<EventCategory[]>([]);

  const handleAddEvent = (date: Date) => {
    setSelectedDate(date);
    setEditingEvent(null);
    setIsDialogOpen(true);
  };

  const handleEditEvent = (event: CalendarEvent) => {
    setEditingEvent(event);
    setIsDialogOpen(true);
  };

  const handleSaveEvent = (event: CalendarEvent) => {
    if (editingEvent) {
      setEvents((currentEvents) =>
        (currentEvents || []).map((e) => (e.id === event.id ? event : e))
      );
    } else {
      setEvents((currentEvents) => [...(currentEvents || []), event]);
    }
    setIsDialogOpen(false);
    setEditingEvent(null);
    setSelectedDate(null);
  };

  const handleDeleteEvent = (eventId: string) => {
    setEvents((currentEvents) => {
      const eventToDelete = (currentEvents || []).find(e => e.id === eventId);
      
      if (eventToDelete?.parentEventId) {
        return (currentEvents || []).filter(e => 
          e.id !== eventToDelete.parentEventId && 
          e.parentEventId !== eventToDelete.parentEventId
        );
      }
      
      return (currentEvents || []).filter(e => 
        e.id !== eventId && 
        e.parentEventId !== eventId
      );
    });
    setIsDialogOpen(false);
    setEditingEvent(null);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingEvent(null);
    setSelectedDate(null);
  };

  const handleToggleCategory = (category: EventCategory) => {
    setSelectedCategories((current) =>
      current.includes(category)
        ? current.filter((c) => c !== category)
        : [...current, category]
    );
  };

  const handleClearFilters = () => {
    setSelectedCategories([]);
  };

  const flattenedEvents = useMemo(() => {
    return flattenRecurringEvents(events || []);
  }, [events]);

  const filteredEvents = useMemo(() => {
    if (selectedCategories.length === 0) {
      return flattenedEvents;
    }
    return flattenedEvents.filter((event) =>
      selectedCategories.includes(event.category)
    );
  }, [flattenedEvents, selectedCategories]);

  const eventCounts = useMemo(() => {
    const counts: Record<EventCategory, number> = {
      work: 0,
      school: 0,
      sports: 0,
      appointment: 0,
      celebration: 0,
      other: 0,
    };

    flattenedEvents.forEach((event) => {
      counts[event.category] = (counts[event.category] || 0) + 1;
    });

    return counts;
  }, [flattenedEvents]);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6 md:py-8 max-w-7xl">
        <div className="flex items-center justify-between mb-6 md:mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary rounded-xl">
              <Calendar size={28} weight="bold" className="text-primary-foreground" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
              Family Calendar
            </h1>
          </div>
          <Button
            onClick={() => handleAddEvent(new Date())}
            size="lg"
            className="shadow-lg hover:shadow-xl transition-shadow"
          >
            <Plus size={20} weight="bold" />
            Add Event
          </Button>
        </div>

        <div className="mb-6">
          <CategoryFilter
            selectedCategories={selectedCategories}
            onToggleCategory={handleToggleCategory}
            onClearFilters={handleClearFilters}
            eventCounts={eventCounts}
          />
        </div>

        <CalendarView
          events={filteredEvents}
          onDateClick={handleAddEvent}
          onEventClick={handleEditEvent}
        />

        <EventDialog
          open={isDialogOpen}
          onOpenChange={handleCloseDialog}
          event={editingEvent}
          selectedDate={selectedDate}
          onSave={handleSaveEvent}
          onDelete={handleDeleteEvent}
        />
      </div>
    </div>
  );
}

export default App;
