"use client";

import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { CalendarIcon, X } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface DateRangePickerProps {
  startDate?: Date;
  endDate?: Date;
  onDateChange: (startDate: Date | undefined, endDate: Date | undefined) => void;
  placeholder?: string;
  className?: string;
}

export function DateRangePicker({
  startDate,
  endDate,
  onDateChange,
  placeholder = "Pick a date range",
  className,
}: DateRangePickerProps) {
  const [isOpen, setIsOpen] = useState(false);

  const clearSelection = () => {
    onDateChange(undefined, undefined);
  };

  const formatDateRange = () => {
    if (startDate && endDate) {
      return `${format(startDate, "MMM dd, yyyy")} - ${format(endDate, "MMM dd, yyyy")}`;
    } else if (startDate) {
      return `${format(startDate, "MMM dd, yyyy")} - ...`;
    }
    return placeholder;
  };

  const handleDateSelect = (range: { from?: Date; to?: Date } | undefined) => {
    if (range?.from && range?.to) {
      // Both dates selected, close the picker
      onDateChange(range.from, range.to);
      setIsOpen(false);
    } else if (range?.from) {
      // Only start date selected, keep picker open
      onDateChange(range.from, undefined);
    } else {
      // No selection
      onDateChange(undefined, undefined);
    }
  };

  return (
    <div className={cn("grid gap-2", className)}>
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant={"outline"}
            className={cn(
              "w-full justify-start text-left font-normal",
              !startDate && "text-muted-foreground"
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {formatDateRange()}
            {(startDate || endDate) && (
              <X 
                className="ml-auto h-4 w-4 opacity-50 hover:opacity-100" 
                onClick={(e) => {
                  e.stopPropagation();
                  clearSelection();
                }}
              />
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <div className="p-3 border-b">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-medium">Select Date Range</h4>
              <Button
                variant="ghost"
                size="sm"
                onClick={clearSelection}
                className="h-6 px-2 text-xs"
              >
                Clear
              </Button>
            </div>
          </div>
          <Calendar
            initialFocus
            mode="range"
            defaultMonth={startDate || new Date()}
            selected={{
              from: startDate,
              to: endDate
            }}
            onSelect={handleDateSelect}
            numberOfMonths={2}
            disabled={(date) => date > new Date() || date < new Date("2020-01-01")}
            className="rounded-md border-0"
            showOutsideDays={true}
            fixedWeeks={true}
          />
          <div className="p-3 border-t bg-muted/50">
            <div className="text-xs text-muted-foreground">
              {startDate && endDate ? (
                <span>✅ Range selected: {format(startDate, "MMM dd")} - {format(endDate, "MMM dd, yyyy")}</span>
              ) : startDate ? (
                <span>📅 Start date: {format(startDate, "MMM dd, yyyy")} - Now select end date</span>
              ) : (
                <span>👆 Click to select start date</span>
              )}
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
