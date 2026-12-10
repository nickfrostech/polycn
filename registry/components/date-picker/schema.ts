import type { ComponentSchema } from "../../types"

export const datePickerSchema: ComponentSchema = {
  name: "date-picker",
  title: "Date Picker",
  description:
    "Date picker composite combining Popover and Calendar with formatted date display.",
  targetPath: "ui/date-picker.tsx",
  dependencies: ["date-fns", "lucide-react"],
  registryDependencies: ["button", "calendar", "popover"],
  requiredSlots: ["trigger", "popoverContent"],
}
