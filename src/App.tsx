import { useState } from 'react';
import { CalendarView } from '@/components/calendar/CalendarView';
import { EventDialog } from '@/components/calendar/EventDialog';
import { useKV } from '@github/spark/hooks';
import { CalendarEvent } from '@/types/event';
import { Calendar, Plus } from '@phosphor-icons/react';
import { Button } from '@/components/ui/button';

function App() {
  const [events, setEvents, deleteEvents] = useKV<CalendarEvent[]>('family-events', []);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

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
    setEvents((currentEvents) => (currentEvents || []).filter((e) => e.id !== eventId));
    setIsDialogOpen(false);
    setEditingEvent(null);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingEvent(null);
    setSelectedDate(null);
  };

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

        <CalendarView
          events={events || []}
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
