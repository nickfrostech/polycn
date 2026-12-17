import { Bold, ChevronsUpDown, Italic, Underline } from "lucide-react"

import { MatrixRows } from "./matrix-table"
import { pick, type ComponentRow } from "./types"

import { Button as DefaultButton } from "../generated/default/button"
import { Button as FrostedButton } from "../generated/frosted/button"
import { Button as CrystalButton } from "../generated/crystal/button"
import { Button as BrutalButton } from "../generated/brutal/button"
import { Button as VanguardButton } from "../generated/vanguard/button"

import { Label as DefaultLabel } from "../generated/default/label"
import { Label as FrostedLabel } from "../generated/frosted/label"
import { Label as CrystalLabel } from "../generated/crystal/label"
import { Label as BrutalLabel } from "../generated/brutal/label"
import { Label as VanguardLabel } from "../generated/vanguard/label"

import { Checkbox as DefaultCheckbox } from "../generated/default/checkbox"
import { Checkbox as FrostedCheckbox } from "../generated/frosted/checkbox"
import { Checkbox as CrystalCheckbox } from "../generated/crystal/checkbox"
import { Checkbox as BrutalCheckbox } from "../generated/brutal/checkbox"
import { Checkbox as VanguardCheckbox } from "../generated/vanguard/checkbox"

import { Switch as DefaultSwitch } from "../generated/default/switch"
import { Switch as FrostedSwitch } from "../generated/frosted/switch"
import { Switch as CrystalSwitch } from "../generated/crystal/switch"
import { Switch as BrutalSwitch } from "../generated/brutal/switch"
import { Switch as VanguardSwitch } from "../generated/vanguard/switch"

import * as DefaultRadioGroup from "../generated/default/radio-group"
import * as FrostedRadioGroup from "../generated/frosted/radio-group"
import * as CrystalRadioGroup from "../generated/crystal/radio-group"
import * as BrutalRadioGroup from "../generated/brutal/radio-group"
import * as VanguardRadioGroup from "../generated/vanguard/radio-group"

import { Slider as DefaultSlider } from "../generated/default/slider"
import { Slider as FrostedSlider } from "../generated/frosted/slider"
import { Slider as CrystalSlider } from "../generated/crystal/slider"
import { Slider as BrutalSlider } from "../generated/brutal/slider"
import { Slider as VanguardSlider } from "../generated/vanguard/slider"

import { Toggle as DefaultToggle } from "../generated/default/toggle"
import { Toggle as FrostedToggle } from "../generated/frosted/toggle"
import { Toggle as CrystalToggle } from "../generated/crystal/toggle"
import { Toggle as BrutalToggle } from "../generated/brutal/toggle"
import { Toggle as VanguardToggle } from "../generated/vanguard/toggle"

import * as DefaultToggleGroup from "../generated/default/toggle-group"
import * as FrostedToggleGroup from "../generated/frosted/toggle-group"
import * as CrystalToggleGroup from "../generated/crystal/toggle-group"
import * as BrutalToggleGroup from "../generated/brutal/toggle-group"
import * as VanguardToggleGroup from "../generated/vanguard/toggle-group"

import * as DefaultTabs from "../generated/default/tabs"
import * as FrostedTabs from "../generated/frosted/tabs"
import * as CrystalTabs from "../generated/crystal/tabs"
import * as BrutalTabs from "../generated/brutal/tabs"
import * as VanguardTabs from "../generated/vanguard/tabs"

import * as DefaultAccordion from "../generated/default/accordion"
import * as FrostedAccordion from "../generated/frosted/accordion"
import * as CrystalAccordion from "../generated/crystal/accordion"
import * as BrutalAccordion from "../generated/brutal/accordion"
import * as VanguardAccordion from "../generated/vanguard/accordion"

import * as DefaultCollapsible from "../generated/default/collapsible"
import * as FrostedCollapsible from "../generated/frosted/collapsible"
import * as CrystalCollapsible from "../generated/crystal/collapsible"
import * as BrutalCollapsible from "../generated/brutal/collapsible"
import * as VanguardCollapsible from "../generated/vanguard/collapsible"

import * as DefaultBreadcrumb from "../generated/default/breadcrumb"
import * as FrostedBreadcrumb from "../generated/frosted/breadcrumb"
import * as CrystalBreadcrumb from "../generated/crystal/breadcrumb"
import * as BrutalBreadcrumb from "../generated/brutal/breadcrumb"
import * as VanguardBreadcrumb from "../generated/vanguard/breadcrumb"

const BUTTONS = {
  default: DefaultButton,
  frosted: FrostedButton,
  crystal: CrystalButton,
  brutal: BrutalButton,
  vanguard: VanguardButton,
}
const LABELS = {
  default: DefaultLabel,
  frosted: FrostedLabel,
  crystal: CrystalLabel,
  brutal: BrutalLabel,
  vanguard: VanguardLabel,
}
const CHECKBOXES = {
  default: DefaultCheckbox,
  frosted: FrostedCheckbox,
  crystal: CrystalCheckbox,
  brutal: BrutalCheckbox,
  vanguard: VanguardCheckbox,
}
const SWITCHES = {
  default: DefaultSwitch,
  frosted: FrostedSwitch,
  crystal: CrystalSwitch,
  brutal: BrutalSwitch,
  vanguard: VanguardSwitch,
}
const RADIO_GROUPS = {
  default: DefaultRadioGroup,
  frosted: FrostedRadioGroup,
  crystal: CrystalRadioGroup,
  brutal: BrutalRadioGroup,
  vanguard: VanguardRadioGroup,
}
const SLIDERS = {
  default: DefaultSlider,
  frosted: FrostedSlider,
  crystal: CrystalSlider,
  brutal: BrutalSlider,
  vanguard: VanguardSlider,
}
const TOGGLES = {
  default: DefaultToggle,
  frosted: FrostedToggle,
  crystal: CrystalToggle,
  brutal: BrutalToggle,
  vanguard: VanguardToggle,
}
const TOGGLE_GROUPS = {
  default: DefaultToggleGroup,
  frosted: FrostedToggleGroup,
  crystal: CrystalToggleGroup,
  brutal: BrutalToggleGroup,
  vanguard: VanguardToggleGroup,
}
const TABS = {
  default: DefaultTabs,
  frosted: FrostedTabs,
  crystal: CrystalTabs,
  brutal: BrutalTabs,
  vanguard: VanguardTabs,
}
const ACCORDIONS = {
  default: DefaultAccordion,
  frosted: FrostedAccordion,
  crystal: CrystalAccordion,
  brutal: BrutalAccordion,
  vanguard: VanguardAccordion,
}
const COLLAPSIBLES = {
  default: DefaultCollapsible,
  frosted: FrostedCollapsible,
  crystal: CrystalCollapsible,
  brutal: BrutalCollapsible,
  vanguard: VanguardCollapsible,
}
const BREADCRUMBS = {
  default: DefaultBreadcrumb,
  frosted: FrostedBreadcrumb,
  crystal: CrystalBreadcrumb,
  brutal: BrutalBreadcrumb,
  vanguard: VanguardBreadcrumb,
}

export const ROWS: ComponentRow[] = [
  {
    id: "checkbox",
    title: "Checkbox",
    primitive: "@base-ui/react/checkbox",
    renderCell: (style) => {
      const Checkbox = pick(CHECKBOXES, style)
      const Label = pick(LABELS, style)
      return (
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <Checkbox id={`cb-1-${style}`} defaultChecked />
            <Label htmlFor={`cb-1-${style}`}>Accept terms</Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id={`cb-2-${style}`} />
            <Label htmlFor={`cb-2-${style}`}>Enable telemetry</Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id={`cb-3-${style}`} disabled />
            <Label htmlFor={`cb-3-${style}`} className="opacity-50">
              Disabled option
            </Label>
          </div>
        </div>
      )
    },
  },
  {
    id: "switch",
    title: "Switch",
    primitive: "@base-ui/react/switch",
    renderCell: (style) => {
      const Switch = pick(SWITCHES, style)
      const Label = pick(LABELS, style)
      return (
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <Switch id={`sw-1-${style}`} defaultChecked />
            <Label htmlFor={`sw-1-${style}`}>Airplane Mode</Label>
          </div>
          <div className="flex items-center gap-2.5">
            <Switch id={`sw-2-${style}`} size="sm" />
            <Label htmlFor={`sw-2-${style}`}>Compact (sm)</Label>
          </div>
        </div>
      )
    },
  },
  {
    id: "radio-group",
    title: "Radio Group",
    primitive: "@base-ui/react/radio-group",
    renderCell: (style) => {
      const RadioSet = pick(RADIO_GROUPS, style)
      const Label = pick(LABELS, style)
      return (
        <RadioSet.RadioGroup defaultValue="comfortable">
          <div className="flex items-center gap-2">
            <RadioSet.RadioGroupItem value="default" id={`r1-${style}`} />
            <Label htmlFor={`r1-${style}`}>Default</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioSet.RadioGroupItem value="comfortable" id={`r2-${style}`} />
            <Label htmlFor={`r2-${style}`}>Comfortable</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioSet.RadioGroupItem value="compact" id={`r3-${style}`} />
            <Label htmlFor={`r3-${style}`}>Compact</Label>
          </div>
        </RadioSet.RadioGroup>
      )
    },
  },
  {
    id: "slider",
    title: "Slider",
    primitive: "@base-ui/react/slider",
    renderCell: (style) => {
      const Slider = pick(SLIDERS, style)
      return (
        <div className="flex flex-col gap-5 w-full py-1">
          <Slider defaultValue={[65]} max={100} step={1} />
          <Slider defaultValue={[25, 75]} max={100} step={5} />
        </div>
      )
    },
  },
  {
    id: "toggle",
    title: "Toggle",
    primitive: "@base-ui/react/toggle",
    renderCell: (style) => {
      const Toggle = pick(TOGGLES, style)
      return (
        <div className="flex flex-wrap items-center gap-2">
          <Toggle defaultPressed aria-label="Toggle bold">
            <Bold />
          </Toggle>
          <Toggle variant="outline" aria-label="Toggle italic">
            <Italic />
          </Toggle>
          <Toggle variant="outline" defaultPressed aria-label="Toggle underline">
            <Underline />
            <span>Underline</span>
          </Toggle>
        </div>
      )
    },
  },
  {
    id: "toggle-group",
    title: "Toggle Group",
    primitive: "@base-ui/react/toggle-group",
    renderCell: (style) => {
      const TG = pick(TOGGLE_GROUPS, style)
      return (
        <div className="flex flex-col gap-3">
          <TG.ToggleGroup
            variant="outline"
            spacing={0}
            defaultValue={["bold"]}
          >
            <TG.ToggleGroupItem value="bold" aria-label="Bold">
              <Bold />
            </TG.ToggleGroupItem>
            <TG.ToggleGroupItem value="italic" aria-label="Italic">
              <Italic />
            </TG.ToggleGroupItem>
            <TG.ToggleGroupItem value="underline" aria-label="Underline">
              <Underline />
            </TG.ToggleGroupItem>
          </TG.ToggleGroup>
        </div>
      )
    },
  },
  {
    id: "tabs",
    title: "Tabs",
    primitive: "@base-ui/react/tabs",
    renderCell: (style) => {
      const TabsSet = pick(TABS, style)
      return (
        <div className="flex flex-col gap-4 w-full">
          <TabsSet.Tabs defaultValue="account">
            <TabsSet.TabsList>
              <TabsSet.TabsTrigger value="account">Account</TabsSet.TabsTrigger>
              <TabsSet.TabsTrigger value="security">Security</TabsSet.TabsTrigger>
            </TabsSet.TabsList>
            <TabsSet.TabsContent value="account" className="pt-1 text-xs text-muted-foreground">
              Manage your PolyCN profile and theme tokens.
            </TabsSet.TabsContent>
            <TabsSet.TabsContent value="security" className="pt-1 text-xs text-muted-foreground">
              Rotate API keys and review active sessions.
            </TabsSet.TabsContent>
          </TabsSet.Tabs>
        </div>
      )
    },
  },
  {
    id: "accordion",
    title: "Accordion",
    primitive: "@base-ui/react/accordion",
    renderCell: (style) => {
      const Acc = pick(ACCORDIONS, style)
      return (
        <Acc.Accordion defaultValue={["item-1"]}>
          <Acc.AccordionItem value="item-1">
            <Acc.AccordionTrigger>Is it accessible?</Acc.AccordionTrigger>
            <Acc.AccordionContent>
              Yes. Built directly on Base UI primitives with full keyboard support.
            </Acc.AccordionContent>
          </Acc.AccordionItem>
          <Acc.AccordionItem value="item-2">
            <Acc.AccordionTrigger>Can I switch styles?</Acc.AccordionTrigger>
            <Acc.AccordionContent>
              Swap between all 5 styles without touching your JSX.
            </Acc.AccordionContent>
          </Acc.AccordionItem>
        </Acc.Accordion>
      )
    },
  },
  {
    id: "collapsible",
    title: "Collapsible",
    primitive: "@base-ui/react/collapsible",
    renderCell: (style) => {
      const Col = pick(COLLAPSIBLES, style)
      const Button = pick(BUTTONS, style)
      const itemCls =
        style === "brutal"
          ? "rounded-[var(--poly-brutal-radius,0px)] border-2 border-foreground bg-background px-3 py-1.5 font-mono text-xs font-bold"
          : style === "vanguard"
            ? "rounded-none border border-primary/50 bg-primary/5 px-3 py-1.5 font-mono text-xs text-primary"
            : style === "crystal"
              ? "rounded-xl border border-white/60 dark:border-white/20 bg-white/35 dark:bg-white/10 px-3 py-1.5 backdrop-blur-xl font-mono text-xs"
              : style === "frosted"
                ? "rounded-xl bg-white/55 dark:bg-white/10 px-3 py-1.5 backdrop-blur-2xl font-mono text-xs"
                : "rounded-md border border-border bg-background/60 px-3 py-1.5 font-mono text-xs"
      return (
        <Col.Collapsible defaultOpen className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold">3 starred repos</span>
            <Col.CollapsibleTrigger
              render={
                <Button variant="ghost" size="icon-sm" aria-label="Toggle">
                  <ChevronsUpDown />
                </Button>
              }
            />
          </div>
          <div className={itemCls}>@polycn/cli</div>
          <Col.CollapsibleContent className="space-y-2">
            <div className={itemCls}>@polycn/generator</div>
            <div className={itemCls}>@esvigy/react</div>
          </Col.CollapsibleContent>
        </Col.Collapsible>
      )
    },
  },
  {
    id: "breadcrumb",
    title: "Breadcrumb",
    primitive: "7-slot navigation",
    renderCell: (style) => {
      const BC = pick(BREADCRUMBS, style)
      return (
        <BC.Breadcrumb>
          <BC.BreadcrumbList>
            <BC.BreadcrumbItem>
              <BC.BreadcrumbLink href="#home" onClick={(e) => e.preventDefault()}>
                Home
              </BC.BreadcrumbLink>
            </BC.BreadcrumbItem>
            <BC.BreadcrumbSeparator />
            <BC.BreadcrumbItem>
              <BC.BreadcrumbEllipsis />
            </BC.BreadcrumbItem>
            <BC.BreadcrumbSeparator />
            <BC.BreadcrumbItem>
              <BC.BreadcrumbLink href="#ui" onClick={(e) => e.preventDefault()}>
                Components
              </BC.BreadcrumbLink>
            </BC.BreadcrumbItem>
            <BC.BreadcrumbSeparator />
            <BC.BreadcrumbItem>
              <BC.BreadcrumbPage>Breadcrumb</BC.BreadcrumbPage>
            </BC.BreadcrumbItem>
          </BC.BreadcrumbList>
        </BC.Breadcrumb>
      )
    },
  },
]

export default function SectionView({ filterId }: { filterId?: string | null }) {
  return <MatrixRows rows={ROWS} filterId={filterId} />
}
