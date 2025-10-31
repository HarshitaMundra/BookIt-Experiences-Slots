import { useState } from "react";
import { Calendar as CalendarIcon, Clock, Users } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import type { Slot } from "@shared/schema";

interface SlotSelectorProps {
  slots: Slot[];
  selectedSlot: Slot | null;
  onSlotSelect: (slot: Slot) => void;
}

export function SlotSelector({ slots, selectedSlot, onSlotSelect }: SlotSelectorProps) {
  const [selectedDate, setSelectedDate] = useState<Date>();

  // Get unique dates from slots
  const uniqueDates = new Set(slots.map(s => s.date));
  const availableDates = Array.from(uniqueDates).map(d => new Date(d));
  
  // Get slots for selected date
  const slotsForDate = selectedDate
    ? slots.filter(s => s.date === format(selectedDate, "yyyy-MM-dd"))
    : [];

  const isDateAvailable = (date: Date) => {
    const dateStr = format(date, "yyyy-MM-dd");
    return slots.some(s => s.date === dateStr && s.isAvailable);
  };

  return (
    <Card className="p-6 space-y-6">
      <div className="space-y-2">
        <h3 className="font-heading font-semibold text-lg">Select Date & Time</h3>
        <p className="text-sm text-muted-foreground">Choose your preferred date and time slot</p>
      </div>

      {/* Date Selector */}
      <div className="space-y-3">
        <label className="text-sm font-medium">Select Date</label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="w-full justify-start text-left font-normal"
              data-testid="button-select-date"
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {selectedDate ? format(selectedDate, "PPP") : "Pick a date"}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              disabled={(date) => !isDateAvailable(date) || date < new Date()}
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </div>

      {/* Time Slots */}
      {selectedDate && slotsForDate.length > 0 && (
        <div className="space-y-3">
          <label className="text-sm font-medium">Select Time Slot</label>
          <div className="grid grid-cols-2 gap-3">
            {slotsForDate.map((slot) => {
              const isSelected = selectedSlot?._id === slot._id;
              const isFull = !slot.isAvailable;
              const spotsLeft = slot.availableSpots;
              const isAlmostFull = spotsLeft <= 3 && spotsLeft > 0;

              return (
                <button
                  key={slot._id}
                  onClick={() => !isFull && onSlotSelect(slot)}
                  disabled={isFull}
                  className={`
                    relative p-4 rounded-lg border-2 text-left transition-all
                    ${isSelected ? 'border-primary bg-primary/5' : 'border-border'}
                    ${isFull ? 'opacity-50 cursor-not-allowed bg-muted' : 'hover-elevate active-elevate-2 cursor-pointer'}
                  `}
                  data-testid={`button-slot-${slot._id}`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-4 w-4" />
                    <span className="font-medium">{slot.time}</span>
                  </div>
                  
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Users className="h-3 w-3" />
                    <span>{spotsLeft} spots left</span>
                  </div>

                  {isAlmostFull && !isFull && (
                    <Badge className="absolute top-2 right-2 text-xs bg-amber-500 text-white">
                      Almost Full
                    </Badge>
                  )}

                  {isFull && (
                    <Badge className="absolute top-2 right-2 text-xs bg-muted text-muted-foreground">
                      Fully Booked
                    </Badge>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {selectedDate && slotsForDate.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          No available slots for this date
        </div>
      )}
    </Card>
  );
}
