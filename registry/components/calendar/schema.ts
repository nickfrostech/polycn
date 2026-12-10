import type { ComponentSchema } from "../../types"

export const calendarSchema: ComponentSchema = {
  name: "calendar",
  title: "Calendar",
  description:
    "Interactive date calendar powered by react-day-picker with month navigation and range selection.",
  targetPath: "ui/calendar.tsx",
  dependencies: ["react-day-picker", "date-fns", "lucide-react"],
  registryDependencies: ["button"],
  requiredSlots: [
    "root",
    "weekday",
    "today",
    "outside",
    "rangeStart",
    "rangeEnd",
    "dayButton",
  ],
}
