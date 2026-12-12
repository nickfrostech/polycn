import type { ComponentSchema } from "../../types"

export const messageScrollerSchema: ComponentSchema = {
  name: "message-scroller",
  title: "Message Scroller",
  description:
    "Auto-scrolling chat viewport that pins to the latest message and shows a jump-to-bottom control when scrolled up.",
  targetPath: "ui/message-scroller.tsx",
  dependencies: ["lucide-react"],
  registryDependencies: ["button"],
  requiredSlots: ["root", "viewport", "content", "scrollButton"],
}
