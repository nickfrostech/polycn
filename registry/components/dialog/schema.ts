import type { ComponentSchema } from "../../types"

export const dialogSchema: ComponentSchema = {
  name: "dialog",
  title: "Dialog",
  description:
    "A window overlaid on either the primary window or another dialog window, built on Base UI.",
  targetPath: "ui/dialog.tsx",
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
