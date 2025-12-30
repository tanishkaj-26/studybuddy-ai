"use client";

import * as React from "react";
import { DayPicker } from "react-day-picker";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "react-day-picker/dist/style.css";
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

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
          /* TABLE — DO NOT TOUCH LAYOUT */
          table: "w-full border-collapse",

          /* HEADER */
          head_cell:
            "text-xs font-medium uppercase text-muted-foreground text-center py-2",

          /* DATE CELL */
          cell: "p-1 text-center align-top h-20",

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
            "flex justify-center items-center relative mb-2",

          nav_button: cn(
            buttonVariants({ variant: "outline" }),
            "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100"
          ),
          nav_button_previous: "absolute left-1",
          nav_button_next: "absolute right-1",

          caption_label:
            "text-sm font-medium",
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
