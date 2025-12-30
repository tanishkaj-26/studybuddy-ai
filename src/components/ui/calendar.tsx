"use client";

import * as React from "react";
import { DayPicker } from "react-day-picker";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "react-day-picker/dist/style.css";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./button";

export type CalendarProps = React.ComponentProps<typeof DayPicker>

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
        showOutsideDays={showOutsideDays}
        className={cn("p-3", className)}
        classNames={{
          /* 🔒 FORCE TABLE LAYOUT (THIS FIXES EVERYTHING) */
          table: "w-full border-collapse table-fixed",
          head_row: "table-row",
          row: "table-row",
          head_cell:
            "table-cell text-center text-xs font-medium text-muted-foreground py-2",
          cell:
            "table-cell align-top text-center h-20 p-1",

          /* DAY BUTTON */
          day:
            "mx-auto flex h-8 w-8 items-center justify-center rounded-full text-sm hover:bg-muted",

          day_today:
            "border border-primary text-primary font-medium",

          day_selected:
            "bg-primary text-primary-foreground",

          day_outside:
            "text-muted-foreground opacity-40",
          
          day_disabled: "text-muted-foreground opacity-30",

          caption:
            "flex justify-center items-center relative mb-3",

          caption_label:
            "text-sm font-medium",

          nav:
            "absolute left-0 right-0 flex justify-between px-2",
            ...classNames
        }}
        components={{
          IconLeft: () => <ChevronLeft className="h-4 w-4" />,
          IconRight: () => <ChevronRight className="h-4 w-4" />,
        }}
        {...props}
      />
  );
}
Calendar.displayName = "Calendar"

export { Calendar }
