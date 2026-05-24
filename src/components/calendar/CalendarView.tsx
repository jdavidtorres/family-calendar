import { useState } from 'react';
import { CalendarEvent } from '@/types/event';
import { EVENT_CATEGORIES } from '@/types/event';
import { CaretLeft, CaretRight, ArrowsClockwise } from '@phosphor-icons/react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion, AnimatePresence } from 'framer-motion';

interface CalendarViewProps {
  events: CalendarEvent[];
  onDateClick: (date: Date) => void;
  onEventClick: (event: CalendarEvent) => void;
}

export function CalendarView({ events, onDateClick, onEventClick }: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [direction, setDirection] = useState(0);

  const daysInMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0
  ).getDate();

  const firstDayOfMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1
  ).getDay();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const goToPreviousMonth = () => {
    setDirection(-1);
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1)
    );
  };

  const goToNextMonth = () => {
    setDirection(1);
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)
    );
  };

  const goToToday = () => {
    setDirection(0);
    setCurrentDate(new Date());
  };

  const getEventsForDate = (day: number) => {
    const dateStr = `${currentDate.getFullYear()}-${String(
      currentDate.getMonth() + 1
    ).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

    return events.filter((event) => event.date === dateStr);
  };

  const isToday = (day: number) => {
    const today = new Date();
    return (
      day === today.getDate() &&
      currentDate.getMonth() === today.getMonth() &&
      currentDate.getFullYear() === today.getFullYear()
    );
  };

  const isPastDate = (day: number) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const checkDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    return checkDate < today;
  };

  const renderCalendarDays = () => {
    const days = [];
    const totalCells = Math.ceil((daysInMonth + firstDayOfMonth) / 7) * 7;

    for (let i = 0; i < totalCells; i++) {
      const day = i - firstDayOfMonth + 1;
      const isValidDay = day > 0 && day <= daysInMonth;

      if (isValidDay) {
        const dayEvents = getEventsForDate(day);
        const today = isToday(day);
        const past = isPastDate(day);

        days.push(
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.01 }}
            className="min-h-32 md:min-h-36"
          >
            <Card
              className={`h-full p-2 md:p-3 cursor-pointer transition-all hover:shadow-lg hover:scale-[1.02] ${
                today ? 'ring-2 ring-primary shadow-md' : ''
              } ${past ? 'opacity-60' : ''}`}
              onClick={() =>
                onDateClick(
                  new Date(currentDate.getFullYear(), currentDate.getMonth(), day)
                )
              }
            >
              <div
                className={`text-sm md:text-base font-semibold mb-2 ${
                  today ? 'text-primary' : 'text-foreground'
                }`}
              >
                {day}
              </div>
              <div className="space-y-1 overflow-hidden">
                {dayEvents.slice(0, 3).map((event) => {
                  const category = EVENT_CATEGORIES.find(
                    (cat) => cat.value === event.category
                  );
                  const isRecurring = event.recurrence && event.recurrence !== 'none';
                  return (
                    <motion.div
                      key={event.id}
                      whileHover={{ scale: 1.05 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        onEventClick(event);
                      }}
                      className="text-xs p-1.5 rounded-md bg-card border-l-4 shadow-sm hover:shadow-md transition-all cursor-pointer"
                      style={{
                        borderLeftColor: category?.color || 'var(--primary)',
                      }}
                    >
                      <div className="flex items-center gap-1">
                        <div className="font-medium truncate flex-1">{event.title}</div>
                        {isRecurring && (
                          <ArrowsClockwise 
                            size={12} 
                            weight="bold" 
                            className="text-muted-foreground flex-shrink-0"
                          />
                        )}
                      </div>
                      <div className="text-muted-foreground text-[10px]">
                        {event.time}
                      </div>
                    </motion.div>
                  );
                })}
                {dayEvents.length > 3 && (
                  <div className="text-[10px] text-muted-foreground font-medium px-1">
                    +{dayEvents.length - 3} more
                  </div>
                )}
              </div>
            </Card>
          </motion.div>
        );
      } else {
        days.push(<div key={i} className="min-h-32 md:min-h-36" />);
      }
    }

    return days;
  };

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            onClick={goToPreviousMonth}
            className="hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            <CaretLeft size={20} weight="bold" />
          </Button>

          <AnimatePresence mode="wait">
            <motion.h2
              key={`${currentDate.getMonth()}-${currentDate.getFullYear()}`}
              initial={{ opacity: 0, x: direction * 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -20 }}
              transition={{ duration: 0.2 }}
              className="text-2xl md:text-3xl font-bold tracking-tight min-w-[200px] md:min-w-[280px] text-center"
            >
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </motion.h2>
          </AnimatePresence>

          <Button
            variant="outline"
            size="icon"
            onClick={goToNextMonth}
            className="hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            <CaretRight size={20} weight="bold" />
          </Button>
        </div>

        <Button
          variant="secondary"
          onClick={goToToday}
          className="shadow-md hover:shadow-lg transition-shadow"
        >
          Today
        </Button>
      </div>

      <div>
        <div className="grid grid-cols-7 gap-1 md:gap-2 mb-2">
          {dayNames.map((day) => (
            <div
              key={day}
              className="text-center text-xs md:text-sm font-semibold text-muted-foreground py-2"
            >
              {day}
            </div>
          ))}
        </div>

        <motion.div
          key={`${currentDate.getMonth()}-${currentDate.getFullYear()}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-7 gap-1 md:gap-2"
        >
          {renderCalendarDays()}
        </motion.div>
      </div>

      {events.length === 0 && (
        <Card className="p-8 md:p-12 text-center">
          <div className="max-w-md mx-auto space-y-3">
            <div className="text-4xl md:text-5xl">📅</div>
            <h3 className="text-xl md:text-2xl font-bold">No Events Yet</h3>
            <p className="text-muted-foreground">
              Click on any date or the "Add Event" button to create your first family event!
            </p>
          </div>
        </Card>
      )}
    </div>
  );
}
