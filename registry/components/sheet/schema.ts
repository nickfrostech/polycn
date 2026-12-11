import type { ComponentSchema } from "../../types"

export const sheetSchema: ComponentSchema = {
  name: "sheet",
  title: "Sheet",
  description:
    "Extends the Dialog component to display content that complements the main content of the screen, built on Base UI.",
  targetPath: "ui/sheet.tsx",
  dependencies: ["@base-ui/react", "lucide-react"],
  registryDependencies: ["button"],
  requiredSlots: [
    "overlay",
    "content",
    "header",
    "footer",
    "title",
    "description",
  ],
}
