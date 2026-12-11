import type { ComponentSchema } from "../../types"

export const alertDialogSchema: ComponentSchema = {
  name: "alert-dialog",
  title: "Alert Dialog",
  description:
    "A modal dialog that interrupts the user with important content and expects a response, built on Base UI.",
  targetPath: "ui/alert-dialog.tsx",
  dependencies: ["@base-ui/react"],
  registryDependencies: ["button"],
  requiredSlots: [
    "overlay",
    "content",
    "header",
    "footer",
    "media",
    "title",
    "description",
  ],
}
