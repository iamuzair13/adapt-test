"use client";

import { useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import dayjs from "dayjs";

export type AnalyticsPeriod = "daily" | "weekly" | "monthly";

interface AnalyticsPeriodSelectorProps {
  period: AnalyticsPeriod;
  selectedDate: Date;
  onPeriodChange: (period: AnalyticsPeriod) => void;
  onDateChange: (date: Date) => void;
}

export function AnalyticsPeriodSelector({
  period,
  selectedDate,
  onPeriodChange,
  onDateChange,
}: AnalyticsPeriodSelectorProps) {
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);

  const getDateLabel = () => {
    switch (period) {
      case "daily":
        return format(selectedDate, "MMM dd, yyyy");
      case "weekly":
        const weekStart = dayjs(selectedDate).startOf("week");
        const weekEnd = dayjs(selectedDate).endOf("week");
        return `${format(weekStart.toDate(), "MMM dd")} - ${format(weekEnd.toDate(), "MMM dd, yyyy")}`;
      case "monthly":
        return format(selectedDate, "MMMM yyyy");
      default:
        return format(selectedDate, "MMM dd, yyyy");
    }
  };

  const getDateDescription = () => {
    switch (period) {
      case "daily":
        return "Select a specific day";
      case "weekly":
        return "Select any day in the week";
      case "monthly":
        return "Select any day in the month";
      default:
        return "Select a date";
    }
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
      <Tabs value={period} onValueChange={(value) => onPeriodChange(value as AnalyticsPeriod)}>
        <TabsList>
          <TabsTrigger value="daily">Daily</TabsTrigger>
          <TabsTrigger value="weekly">Weekly</TabsTrigger>
          <TabsTrigger value="monthly">Monthly</TabsTrigger>
        </TabsList>
      </Tabs>

      <Popover open={isDatePickerOpen} onOpenChange={setIsDatePickerOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={cn(
              "w-full sm:w-[280px] justify-start text-left font-normal",
              !selectedDate && "text-muted-foreground"
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {selectedDate ? getDateLabel() : "Pick a date"}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="end">
          <div className="p-3 border-b">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-medium">Select Date</h4>
                <p className="text-xs text-muted-foreground mt-1">
                  {getDateDescription()}
                </p>
              </div>
            </div>
          </div>
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={(date) => {
              if (date) {
                onDateChange(date);
                setIsDatePickerOpen(false);
              }
            }}
            disabled={(date) => date > new Date()}
            className="rounded-md border-0"
            showOutsideDays={true}
            fixedWeeks={true}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}

