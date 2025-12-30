"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { DayPicker } from "react-day-picker"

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
        months: "flex flex-col",
        month: "space-y-4",
      
        caption: "relative flex items-center justify-center py-2",
        caption_label: "text-base font-medium",
        nav: "flex items-center gap-1",
        nav_button: cn(
          buttonVariants({ variant: "ghost" }),
          "h-8 w-8 rounded-full hover:bg-muted"
        ),
        nav_button_previous: "absolute left-1",
        nav_button_next: "absolute right-1",
      
        table: "w-full border-collapse table-fixed",
        head_row: "",
        head_cell:
          "text-muted-foreground text-xs font-medium text-center py-2 uppercase",
      
        row: "",
        cell: "text-center p-1",
      
        day: cn(
          buttonVariants({ variant: "ghost" }),
          "h-10 w-10 rounded-full mx-auto font-normal text-sm hover:bg-muted focus-visible:ring-2 focus-visible:ring-primary"
        ),
      
        day_selected:
          "bg-primary text-primary-foreground hover:bg-primary",
        day_today:
          "border border-primary text-primary font-medium",
        day_outside:
          "text-muted-foreground opacity-40",
        day_disabled:
          "text-muted-foreground opacity-30",
        day_hidden:
          "invisible",
        ...classNames,
      }}
      components={{
        IconLeft: () => <ChevronLeft className="h-4 w-4" />,
        IconRight: () => <ChevronRight className="h-4 w-4" />,
      }}
      {...props}
    />
  )
}
Calendar.displayName = "Calendar"

export { Calendar }
