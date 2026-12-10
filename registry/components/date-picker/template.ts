import type { SlotRecipe } from "../../types"
import { quoteString } from "../format"

export function renderDatePickerTemplate(recipe: SlotRecipe): string {
  const { trigger, popoverContent } = recipe.slots

  return `"use client"

import * as React from "react"
import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "./button"
import { Calendar } from "./calendar"
import { Popover, PopoverContent, PopoverTrigger } from "./popover"

export interface DatePickerProps {
  date?: Date
  onDateChange?: (date: Date | undefined) => void
  placeholder?: string
  className?: string
  disabled?: boolean
}

function DatePicker({
  date,
  onDateChange,
  placeholder = "Pick a date",
  className,
  disabled = false,
}: DatePickerProps) {
  const [internalDate, setInternalDate] = React.useState<Date | undefined>(date)
  const selected = date !== undefined ? date : internalDate

  const handleSelect = (nextDate: Date | undefined) => {
    if (onDateChange) {
      onDateChange(nextDate)
    } else {
      setInternalDate(nextDate)
    }
  }

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            variant="outline"
            disabled={disabled}
            data-slot="date-picker-trigger"
            data-empty={!selected}
            className={cn(${quoteString(trigger)}, className)}
          >
            <CalendarIcon className="size-4 shrink-0 opacity-70" />
            <span>{selected ? format(selected, "PPP") : placeholder}</span>
          </Button>
        }
      />
      <PopoverContent
        align="start"
        className={cn(${quoteString(popoverContent)})}
      >
        <Calendar
          mode="single"
          selected={selected}
          onSelect={handleSelect}
        />
      </PopoverContent>
    </Popover>
  )
}

export { DatePicker }
`
}
