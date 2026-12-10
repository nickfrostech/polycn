import type { ComponentSchema } from "../../types"

export const inputOtpSchema: ComponentSchema = {
  name: "input-otp",
  title: "Input OTP",
  description:
    "Accessible one-time password input with segmented character slots, active focus indicators, and copy-paste support.",
  targetPath: "ui/input-otp.tsx",
  dependencies: ["input-otp", "lucide-react"],
  registryDependencies: [],
  requiredSlots: ["container", "input", "group", "slot", "caret", "separator"],
}
