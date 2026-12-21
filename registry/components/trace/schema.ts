import type { ComponentSchema } from "../../types"

export const traceSchema: ComponentSchema = {
  name: "trace",
  title: "Trace",
  description:
    "Agent reasoning and tool-call execution trace timeline with status indicators and expandable step details.",
  targetPath: "ui/trace.tsx",
  dependencies: ["lucide-react"],
  registryDependencies: ["spinner"],
  requiredSlots: [
    "root",
    "item",
    "trigger",
    "indicator",
    "title",
    "duration",
    "content",
  ],
}
