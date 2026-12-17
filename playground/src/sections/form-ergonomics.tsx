import { useForm } from "react-hook-form"
import { Copy, Search, ShieldCheck } from "lucide-react"

import { MatrixRows } from "./matrix-table"
import { pick, type ComponentRow, type StyleId } from "./types"

import * as DefaultForm from "../generated/default/form"
import * as FrostedForm from "../generated/frosted/form"
import * as CrystalForm from "../generated/crystal/form"
import * as BrutalForm from "../generated/brutal/form"
import * as VanguardForm from "../generated/vanguard/form"

import { Button as DefaultButton } from "../generated/default/button"
import { Button as FrostedButton } from "../generated/frosted/button"
import { Button as CrystalButton } from "../generated/crystal/button"
import { Button as BrutalButton } from "../generated/brutal/button"
import { Button as VanguardButton } from "../generated/vanguard/button"

import { Input as DefaultInput } from "../generated/default/input"
import { Input as FrostedInput } from "../generated/frosted/input"
import { Input as CrystalInput } from "../generated/crystal/input"
import { Input as BrutalInput } from "../generated/brutal/input"
import { Input as VanguardInput } from "../generated/vanguard/input"

import * as DefaultField from "../generated/default/field"
import * as FrostedField from "../generated/frosted/field"
import * as CrystalField from "../generated/crystal/field"
import * as BrutalField from "../generated/brutal/field"
import * as VanguardField from "../generated/vanguard/field"

import * as DefaultInputGroup from "../generated/default/input-group"
import * as FrostedInputGroup from "../generated/frosted/input-group"
import * as CrystalInputGroup from "../generated/crystal/input-group"
import * as BrutalInputGroup from "../generated/brutal/input-group"
import * as VanguardInputGroup from "../generated/vanguard/input-group"

import * as DefaultButtonGroup from "../generated/default/button-group"
import * as FrostedButtonGroup from "../generated/frosted/button-group"
import * as CrystalButtonGroup from "../generated/crystal/button-group"
import * as BrutalButtonGroup from "../generated/brutal/button-group"
import * as VanguardButtonGroup from "../generated/vanguard/button-group"

import * as DefaultNativeSelect from "../generated/default/native-select"
import * as FrostedNativeSelect from "../generated/frosted/native-select"
import * as CrystalNativeSelect from "../generated/crystal/native-select"
import * as BrutalNativeSelect from "../generated/brutal/native-select"
import * as VanguardNativeSelect from "../generated/vanguard/native-select"

import * as DefaultInputOTP from "../generated/default/input-otp"
import * as FrostedInputOTP from "../generated/frosted/input-otp"
import * as CrystalInputOTP from "../generated/crystal/input-otp"
import * as BrutalInputOTP from "../generated/brutal/input-otp"
import * as VanguardInputOTP from "../generated/vanguard/input-otp"

import * as DefaultItem from "../generated/default/item"
import * as FrostedItem from "../generated/frosted/item"
import * as CrystalItem from "../generated/crystal/item"
import * as BrutalItem from "../generated/brutal/item"
import * as VanguardItem from "../generated/vanguard/item"

const BUTTONS = {
  default: DefaultButton,
  frosted: FrostedButton,
  crystal: CrystalButton,
  brutal: BrutalButton,
  vanguard: VanguardButton,
}
const INPUTS = {
  default: DefaultInput,
  frosted: FrostedInput,
  crystal: CrystalInput,
  brutal: BrutalInput,
  vanguard: VanguardInput,
}
const FIELDS = {
  default: DefaultField,
  frosted: FrostedField,
  crystal: CrystalField,
  brutal: BrutalField,
  vanguard: VanguardField,
}
const INPUT_GROUPS = {
  default: DefaultInputGroup,
  frosted: FrostedInputGroup,
  crystal: CrystalInputGroup,
  brutal: BrutalInputGroup,
  vanguard: VanguardInputGroup,
}
const BUTTON_GROUPS = {
  default: DefaultButtonGroup,
  frosted: FrostedButtonGroup,
  crystal: CrystalButtonGroup,
  brutal: BrutalButtonGroup,
  vanguard: VanguardButtonGroup,
}
const NATIVE_SELECTS = {
  default: DefaultNativeSelect,
  frosted: FrostedNativeSelect,
  crystal: CrystalNativeSelect,
  brutal: BrutalNativeSelect,
  vanguard: VanguardNativeSelect,
}
const INPUT_OTPS = {
  default: DefaultInputOTP,
  frosted: FrostedInputOTP,
  crystal: CrystalInputOTP,
  brutal: BrutalInputOTP,
  vanguard: VanguardInputOTP,
}
const ITEMS = {
  default: DefaultItem,
  frosted: FrostedItem,
  crystal: CrystalItem,
  brutal: BrutalItem,
  vanguard: VanguardItem,
}

export const ROWS: ComponentRow[] = [
  {
    id: "field",
    title: "Field",
    primitive: "React + Label + Separator",
    renderCell: (style) => {
      const F = pick(FIELDS, style)
      const Input = pick(INPUTS, style)
      return (
        <F.Field>
          <F.FieldLabel htmlFor={`fld-user-${style}`}>Username</F.FieldLabel>
          <Input id={`fld-user-${style}`} placeholder="@polycn" />
          <F.FieldDescription>
            Choose a unique handle for your registry.
          </F.FieldDescription>
        </F.Field>
      )
    },
  },
  {
    id: "input-group",
    title: "Input Group",
    primitive: "React + Input + Button",
    renderCell: (style) => {
      const IG = pick(INPUT_GROUPS, style)
      return (
        <IG.InputGroup>
          <IG.InputGroupAddon align="inline-start">
            <Search />
          </IG.InputGroupAddon>
          <IG.InputGroupInput placeholder="Search registry..." />
          <IG.InputGroupAddon align="inline-end">
            <IG.InputGroupButton aria-label="Copy">
              <Copy />
            </IG.InputGroupButton>
          </IG.InputGroupAddon>
        </IG.InputGroup>
      )
    },
  },
  {
    id: "button-group",
    title: "Button Group",
    primitive: "@base-ui/react/use-render",
    renderCell: (style) => {
      const BG = pick(BUTTON_GROUPS, style)
      const Button = pick(BUTTONS, style)
      return (
        <BG.ButtonGroup>
          <BG.ButtonGroupText>Format</BG.ButtonGroupText>
          <Button variant="outline" size="sm">
            JSON
          </Button>
          <Button variant="outline" size="sm">
            TSX
          </Button>
        </BG.ButtonGroup>
      )
    },
  },
  {
    id: "native-select",
    title: "Native Select",
    primitive: "<select> + lucide-react",
    renderCell: (style) => {
      const NS = pick(NATIVE_SELECTS, style)
      return (
        <NS.NativeSelect defaultValue="crystal" className="w-40">
          <NS.NativeSelectOption value="default">Default</NS.NativeSelectOption>
          <NS.NativeSelectOption value="frosted">Frosted</NS.NativeSelectOption>
          <NS.NativeSelectOption value="crystal">Crystal</NS.NativeSelectOption>
          <NS.NativeSelectOption value="brutal">Brutal</NS.NativeSelectOption>
          <NS.NativeSelectOption value="vanguard">Vanguard</NS.NativeSelectOption>
        </NS.NativeSelect>
      )
    },
  },
  {
    id: "input-otp",
    title: "Input OTP",
    primitive: "input-otp",
    renderCell: (style) => {
      const OTP = pick(INPUT_OTPS, style)
      return (
        <OTP.InputOTP maxLength={4} defaultValue="42">
          <OTP.InputOTPGroup>
            <OTP.InputOTPSlot index={0} />
            <OTP.InputOTPSlot index={1} />
          </OTP.InputOTPGroup>
          <OTP.InputOTPSeparator />
          <OTP.InputOTPGroup>
            <OTP.InputOTPSlot index={2} />
            <OTP.InputOTPSlot index={3} />
          </OTP.InputOTPGroup>
        </OTP.InputOTP>
      )
    },
  },
  {
    id: "item",
    title: "Item",
    primitive: "@base-ui/react/use-render",
    renderCell: (style) => {
      const It = pick(ITEMS, style)
      const Button = pick(BUTTONS, style)
      return (
        <It.Item variant="outline" size="sm">
          <It.ItemMedia variant="icon">
            <ShieldCheck />
          </It.ItemMedia>
          <It.ItemContent>
            <It.ItemTitle>Two-factor auth</It.ItemTitle>
            <It.ItemDescription>Enabled via passkey</It.ItemDescription>
          </It.ItemContent>
          <It.ItemActions>
            <Button variant="outline" size="sm">
              Edit
            </Button>
          </It.ItemActions>
        </It.Item>
      )
    },
  },
  {
    id: "form",
    title: "Form",
    primitive: "react-hook-form",
    renderCell: (style) => <FormPreview style={style} />,
  },
]

const FORMS = {
  default: DefaultForm,
  frosted: FrostedForm,
  crystal: CrystalForm,
  brutal: BrutalForm,
  vanguard: VanguardForm,
}

function FormPreview({ style }: { style: StyleId }) {
  const F = pick(FORMS, style)
  const Input = pick(INPUTS, style)
  const form = useForm({ defaultValues: { email: "dev@polycn.dev" } })
  return (
    <F.Form {...form}>
      <form onSubmit={(e) => e.preventDefault()} className="w-full">
        <F.FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <F.FormItem>
              <F.FormLabel>Email</F.FormLabel>
              <F.FormControl>
                <Input {...field} />
              </F.FormControl>
              <F.FormDescription>Managed via react-hook-form.</F.FormDescription>
              <F.FormMessage />
            </F.FormItem>
          )}
        />
      </form>
    </F.Form>
  )
}

export default function SectionView({ filterId }: { filterId?: string | null }) {
  return <MatrixRows rows={ROWS} filterId={filterId} />
}
