import type { ComponentSchema } from "../../types"

export const questionnaireSchema: ComponentSchema = {
  name: "questionnaire",
  title: "Questionnaire",
  description:
    "Structured clarifying question prompt card for interactive agent workflows with selectable options.",
  targetPath: "ui/questionnaire.tsx",
  dependencies: ["lucide-react"],
  registryDependencies: [],
  requiredSlots: [
    "root",
    "header",
    "title",
    "description",
    "options",
    "option",
    "footer",
  ],
}
