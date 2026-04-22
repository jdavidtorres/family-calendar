import { useState, useEffect } from 'react';
import { CalendarEvent, EVENT_CATEGORIES, EventCategory, RecurrenceType } from '@/types/event';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { FloppyDisk, Trash, Clock, Tag, ArrowsClockwise } from '@phosphor-icons/react';
import { getDefaultRecurrenceEndDate } from '@/lib/recurring-events';

interface EventDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  event: CalendarEvent | null;
  selectedDate: Date | null;
  onSave: (event: CalendarEvent) => void;
  onDelete: (eventId: string) => void;
}

export function EventDialog({
  open,
  onOpenChange,
  event,
  selectedDate,
  onSave,
  onDelete,
}: EventDialogProps) {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [category, setCategory] = useState<EventCategory>('other');
  const [description, setDescription] = useState('');
  const [recurrence, setRecurrence] = useState<RecurrenceType>('none');
  const [recurrenceEndDate, setRecurrenceEndDate] = useState('');

  useEffect(() => {
    if (event) {
      setTitle(event.title);
      setDate(event.date);
      setTime(event.time);
      setCategory(event.category);
      setDescription(event.description || '');
      setRecurrence(event.recurrence || 'none');
      setRecurrenceEndDate(event.recurrenceEndDate || '');
    } else if (selectedDate) {
      const year = selectedDate.getFullYear();
      const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
      const day = String(selectedDate.getDate()).padStart(2, '0');
      setDate(`${year}-${month}-${day}`);
      setTitle('');
      setTime('09:00');
      setCategory('other');
      setDescription('');
      setRecurrence('none');
      setRecurrenceEndDate('');
    }
  }, [event, selectedDate, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !date || !time) {
      return;
    }

    const finalRecurrenceEndDate = recurrence !== 'none' 
      ? (recurrenceEndDate || getDefaultRecurrenceEndDate(date, recurrence))
      : undefined;

    const eventData: CalendarEvent = {
      id: event?.id || `event-${Date.now()}`,
      title: title.trim(),
      date,
      time,
      category,
      description: description.trim(),
      recurrence,
      recurrenceEndDate: finalRecurrenceEndDate,
    };

    onSave(eventData);
    resetForm();
  };

  const handleDelete = () => {
    if (event) {
      onDelete(event.id);
      resetForm();
    }
  };

  const resetForm = () => {
    setTitle('');
    setDate('');
    setTime('09:00');
    setCategory('other');
    setDescription('');
    setRecurrence('none');
    setRecurrenceEndDate('');
  };

  const handleRecurrenceChange = (value: RecurrenceType) => {
    setRecurrence(value);
    if (value !== 'none' && date) {
      setRecurrenceEndDate(getDefaultRecurrenceEndDate(date, value));
    } else {
      setRecurrenceEndDate('');
    }
  };

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) {
      resetForm();
    }
    onOpenChange(newOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">
            {event ? 'Edit Event' : 'Add New Event'}
          </DialogTitle>
          <DialogDescription>
            {event
              ? 'Update the event details below.'
              : 'Fill in the details for your family event.'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 py-4">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-sm font-semibold">
              Event Title *
            </Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Soccer practice, Doctor appointment..."
              required
              className="text-base"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date" className="text-sm font-semibold">
                Date *
              </Label>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                className="text-base"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="time" className="text-sm font-semibold flex items-center gap-1.5">
                <Clock size={16} weight="bold" />
                Time *
              </Label>
              <Input
                id="time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
                className="text-base"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="category" className="text-sm font-semibold flex items-center gap-1.5">
              <Tag size={16} weight="bold" />
              Category
            </Label>
            <Select value={category} onValueChange={(value) => setCategory(value as EventCategory)}>
              <SelectTrigger id="category" className="text-base">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {EVENT_CATEGORIES.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: cat.color }}
                      />
                      {cat.label}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm font-semibold">
              Description (optional)
            </Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add any additional details..."
              rows={3}
              className="text-base resize-none"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="recurrence" className="text-sm font-semibold flex items-center gap-1.5">
              <ArrowsClockwise size={16} weight="bold" />
              Repeat
            </Label>
            <Select value={recurrence} onValueChange={handleRecurrenceChange}>
              <SelectTrigger id="recurrence" className="text-base">
                <SelectValue placeholder="Select recurrence" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Does not repeat</SelectItem>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {recurrence !== 'none' && (
            <div className="space-y-2">
              <Label htmlFor="recurrence-end" className="text-sm font-semibold">
                Repeat Until
              </Label>
              <Input
                id="recurrence-end"
                type="date"
                value={recurrenceEndDate}
                onChange={(e) => setRecurrenceEndDate(e.target.value)}
                min={date}
                required
                className="text-base"
              />
              <p className="text-xs text-muted-foreground">
                The event will repeat {recurrence === 'weekly' ? 'every week' : 'every month'} until this date
              </p>
            </div>
          )}

          <DialogFooter className="gap-2 sm:gap-0">
            {event && (
              <Button
                type="button"
                variant="destructive"
                onClick={handleDelete}
                className="sm:mr-auto"
              >
                <Trash size={18} weight="bold" />
                Delete
              </Button>
            )}
            <Button type="submit" className="shadow-md hover:shadow-lg">
              <FloppyDisk size={18} weight="bold" />
              {event ? 'Update' : 'Save'} Event
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
