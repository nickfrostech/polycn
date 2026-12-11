import type { ComponentSchema } from "../../types"

export const sonnerSchema: ComponentSchema = {
  name: "sonner",
  title: "Sonner",
  description:
    "Opinionated toast notification component powered by Sonner with PolyCN style theming.",
  targetPath: "ui/sonner.tsx",
  dependencies: ["sonner", "lucide-react"],
  registryDependencies: [],
  requiredSlots: ["toast", "title", "description", "actionButton", "cancelButton"],
}
