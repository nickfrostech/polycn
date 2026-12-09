import type { ComponentSchema } from "../../types"

export const spinnerSchema: ComponentSchema = {
  name: "spinner",
  title: "Spinner",
  description: "An indicator that can be used to show a loading state.",
  targetPath: "ui/spinner.tsx",
  dependencies: ["lucide-react"],
  registryDependencies: [],
  requiredSlots: ["root"],
}
