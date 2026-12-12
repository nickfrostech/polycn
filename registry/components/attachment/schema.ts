import type { ComponentSchema } from "../../types"

export const attachmentSchema: ComponentSchema = {
  name: "attachment",
  title: "Attachment",
  description:
    "File and media attachment pill with preview icon/thumbnail, filename, size metadata, and remove action.",
  targetPath: "ui/attachment.tsx",
  dependencies: ["lucide-react"],
  registryDependencies: [],
  requiredSlots: ["list", "root", "preview", "info", "name", "meta", "remove"],
}
