import type { ComponentSchema } from "../../types"

export const toastSchema: ComponentSchema = {
  name: "toast",
  title: "Toast",
  description:
    "Stackable, swipeable notification toasts powered by Base UI Toast manager.",
  targetPath: "ui/toast.tsx",
  dependencies: ["@base-ui/react", "lucide-react"],
  registryDependencies: ["button"],
  requiredSlots: [
    "viewport",
    "root",
    "content",
    "title",
    "description",
    "close",
  ],
}
