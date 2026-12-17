import { EmptyFolder } from "@esvigy/react"
import { AlertCircle, Info, Sparkles } from "lucide-react"

import { MatrixRows } from "./matrix-table"
import { pick, type ComponentRow } from "./types"

import { Button as DefaultButton } from "../generated/default/button"
import { Button as FrostedButton } from "../generated/frosted/button"
import { Button as CrystalButton } from "../generated/crystal/button"
import { Button as BrutalButton } from "../generated/brutal/button"
import { Button as VanguardButton } from "../generated/vanguard/button"

import * as DefaultCard from "../generated/default/card"
import * as FrostedCard from "../generated/frosted/card"
import * as CrystalCard from "../generated/crystal/card"
import * as BrutalCard from "../generated/brutal/card"
import * as VanguardCard from "../generated/vanguard/card"

import { Input as DefaultInput } from "../generated/default/input"
import { Input as FrostedInput } from "../generated/frosted/input"
import { Input as CrystalInput } from "../generated/crystal/input"
import { Input as BrutalInput } from "../generated/brutal/input"
import { Input as VanguardInput } from "../generated/vanguard/input"

import { Badge as DefaultBadge } from "../generated/default/badge"
import { Badge as FrostedBadge } from "../generated/frosted/badge"
import { Badge as CrystalBadge } from "../generated/crystal/badge"
import { Badge as BrutalBadge } from "../generated/brutal/badge"
import { Badge as VanguardBadge } from "../generated/vanguard/badge"

import { Textarea as DefaultTextarea } from "../generated/default/textarea"
import { Textarea as FrostedTextarea } from "../generated/frosted/textarea"
import { Textarea as CrystalTextarea } from "../generated/crystal/textarea"
import { Textarea as BrutalTextarea } from "../generated/brutal/textarea"
import { Textarea as VanguardTextarea } from "../generated/vanguard/textarea"

import { Label as DefaultLabel } from "../generated/default/label"
import { Label as FrostedLabel } from "../generated/frosted/label"
import { Label as CrystalLabel } from "../generated/crystal/label"
import { Label as BrutalLabel } from "../generated/brutal/label"
import { Label as VanguardLabel } from "../generated/vanguard/label"

import { Separator as DefaultSeparator } from "../generated/default/separator"
import { Separator as FrostedSeparator } from "../generated/frosted/separator"
import { Separator as CrystalSeparator } from "../generated/crystal/separator"
import { Separator as BrutalSeparator } from "../generated/brutal/separator"
import { Separator as VanguardSeparator } from "../generated/vanguard/separator"

import * as DefaultAvatar from "../generated/default/avatar"
import * as FrostedAvatar from "../generated/frosted/avatar"
import * as CrystalAvatar from "../generated/crystal/avatar"
import * as BrutalAvatar from "../generated/brutal/avatar"
import * as VanguardAvatar from "../generated/vanguard/avatar"

import * as DefaultAlert from "../generated/default/alert"
import * as FrostedAlert from "../generated/frosted/alert"
import * as CrystalAlert from "../generated/crystal/alert"
import * as BrutalAlert from "../generated/brutal/alert"
import * as VanguardAlert from "../generated/vanguard/alert"

import * as DefaultProgress from "../generated/default/progress"
import * as FrostedProgress from "../generated/frosted/progress"
import * as CrystalProgress from "../generated/crystal/progress"
import * as BrutalProgress from "../generated/brutal/progress"
import * as VanguardProgress from "../generated/vanguard/progress"

import { Skeleton as DefaultSkeleton } from "../generated/default/skeleton"
import { Skeleton as FrostedSkeleton } from "../generated/frosted/skeleton"
import { Skeleton as CrystalSkeleton } from "../generated/crystal/skeleton"
import { Skeleton as BrutalSkeleton } from "../generated/brutal/skeleton"
import { Skeleton as VanguardSkeleton } from "../generated/vanguard/skeleton"

import { Spinner as DefaultSpinner } from "../generated/default/spinner"
import { Spinner as FrostedSpinner } from "../generated/frosted/spinner"
import { Spinner as CrystalSpinner } from "../generated/crystal/spinner"
import { Spinner as BrutalSpinner } from "../generated/brutal/spinner"
import { Spinner as VanguardSpinner } from "../generated/vanguard/spinner"

import * as DefaultKbd from "../generated/default/kbd"
import * as FrostedKbd from "../generated/frosted/kbd"
import * as CrystalKbd from "../generated/crystal/kbd"
import * as BrutalKbd from "../generated/brutal/kbd"
import * as VanguardKbd from "../generated/vanguard/kbd"

import * as DefaultEmpty from "../generated/default/empty"
import * as FrostedEmpty from "../generated/frosted/empty"
import * as CrystalEmpty from "../generated/crystal/empty"
import * as BrutalEmpty from "../generated/brutal/empty"
import * as VanguardEmpty from "../generated/vanguard/empty"

const BUTTONS = {
  default: DefaultButton,
  frosted: FrostedButton,
  crystal: CrystalButton,
  brutal: BrutalButton,
  vanguard: VanguardButton,
}
const CARDS = {
  default: DefaultCard,
  frosted: FrostedCard,
  crystal: CrystalCard,
  brutal: BrutalCard,
  vanguard: VanguardCard,
}
const INPUTS = {
  default: DefaultInput,
  frosted: FrostedInput,
  crystal: CrystalInput,
  brutal: BrutalInput,
  vanguard: VanguardInput,
}
const BADGES = {
  default: DefaultBadge,
  frosted: FrostedBadge,
  crystal: CrystalBadge,
  brutal: BrutalBadge,
  vanguard: VanguardBadge,
}
const TEXTAREAS = {
  default: DefaultTextarea,
  frosted: FrostedTextarea,
  crystal: CrystalTextarea,
  brutal: BrutalTextarea,
  vanguard: VanguardTextarea,
}
const LABELS = {
  default: DefaultLabel,
  frosted: FrostedLabel,
  crystal: CrystalLabel,
  brutal: BrutalLabel,
  vanguard: VanguardLabel,
}
const SEPARATORS = {
  default: DefaultSeparator,
  frosted: FrostedSeparator,
  crystal: CrystalSeparator,
  brutal: BrutalSeparator,
  vanguard: VanguardSeparator,
}
const AVATARS = {
  default: DefaultAvatar,
  frosted: FrostedAvatar,
  crystal: CrystalAvatar,
  brutal: BrutalAvatar,
  vanguard: VanguardAvatar,
}
const ALERTS = {
  default: DefaultAlert,
  frosted: FrostedAlert,
  crystal: CrystalAlert,
  brutal: BrutalAlert,
  vanguard: VanguardAlert,
}
const PROGRESSES = {
  default: DefaultProgress,
  frosted: FrostedProgress,
  crystal: CrystalProgress,
  brutal: BrutalProgress,
  vanguard: VanguardProgress,
}
const SKELETONS = {
  default: DefaultSkeleton,
  frosted: FrostedSkeleton,
  crystal: CrystalSkeleton,
  brutal: BrutalSkeleton,
  vanguard: VanguardSkeleton,
}
const SPINNERS = {
  default: DefaultSpinner,
  frosted: FrostedSpinner,
  crystal: CrystalSpinner,
  brutal: BrutalSpinner,
  vanguard: VanguardSpinner,
}
const KBDS = {
  default: DefaultKbd,
  frosted: FrostedKbd,
  crystal: CrystalKbd,
  brutal: BrutalKbd,
  vanguard: VanguardKbd,
}
const EMPTIES = {
  default: DefaultEmpty,
  frosted: FrostedEmpty,
  crystal: CrystalEmpty,
  brutal: BrutalEmpty,
  vanguard: VanguardEmpty,
}

export const ROWS: ComponentRow[] = [
  {
    id: "button",
    title: "Button",
    primitive: "@base-ui/react/button",
    renderCell: (style) => {
      const Button = pick(BUTTONS, style)
      return (
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="default">Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="link">Link</Button>
          </div>
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-border/50">
            <Button size="sm">Small</Button>
            <Button size="default">Default</Button>
            <Button size="lg">Large</Button>
            <Button size="icon" aria-label="Sparkle">
              <Sparkles />
            </Button>
          </div>
        </div>
      )
    },
  },
  {
    id: "card",
    title: "Card",
    primitive: "6-slot compound",
    renderCell: (style) => {
      const CardSet = pick(CARDS, style)
      const Button = pick(BUTTONS, style)
      return (
        <CardSet.Card className="w-full">
          <CardSet.CardHeader className="p-4">
            <CardSet.CardTitle>Deploy Release</CardSet.CardTitle>
            <CardSet.CardDescription>
              Same JSX across every style.
            </CardSet.CardDescription>
          </CardSet.CardHeader>
          <CardSet.CardContent className="p-4 pt-2 text-xs text-muted-foreground">
            One unified contract compiled from registry recipes.
          </CardSet.CardContent>
          <CardSet.CardFooter className="p-4 pt-3 justify-end gap-2">
            <Button variant="outline" size="sm">
              Cancel
            </Button>
            <Button variant="default" size="sm">
              Deploy
            </Button>
          </CardSet.CardFooter>
        </CardSet.Card>
      )
    },
  },
  {
    id: "input",
    title: "Input",
    primitive: "@base-ui/react/input",
    renderCell: (style) => {
      const Input = pick(INPUTS, style)
      return (
        <div className="flex flex-col gap-2.5 w-full">
          <Input placeholder="email@polycn.dev" />
          <Input type="password" placeholder="Password..." />
          <Input disabled placeholder="Disabled state" />
        </div>
      )
    },
  },
  {
    id: "badge",
    title: "Badge",
    primitive: "VariantRecipe (cva)",
    renderCell: (style) => {
      const Badge = pick(BADGES, style)
      return (
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge variant="default">Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Error</Badge>
          <Badge variant="ghost">Ghost</Badge>
          <Badge variant="link">Link</Badge>
        </div>
      )
    },
  },
  {
    id: "textarea",
    title: "Textarea",
    primitive: "VariantRecipe (cva)",
    renderCell: (style) => {
      const Textarea = pick(TEXTAREAS, style)
      return (
        <div className="flex flex-col gap-2.5 w-full">
          <Textarea rows={2} placeholder="Write a release note..." />
          <Textarea rows={1} disabled placeholder="Disabled textarea" />
        </div>
      )
    },
  },
  {
    id: "label",
    title: "Label",
    primitive: "VariantRecipe (cva)",
    renderCell: (style) => {
      const Label = pick(LABELS, style)
      const Input = pick(INPUTS, style)
      return (
        <div className="flex flex-col gap-2 w-full">
          <Label htmlFor={`email-${style}`}>Workspace Email</Label>
          <Input id={`email-${style}`} placeholder="nick@polycn.dev" />
        </div>
      )
    },
  },
  {
    id: "separator",
    title: "Separator",
    primitive: "@base-ui/react/separator",
    renderCell: (style) => {
      const Separator = pick(SEPARATORS, style)
      return (
        <div className="flex flex-col gap-3 w-full text-xs">
          <div>
            <div className="font-semibold">PolyCN Registry</div>
            <p className="text-muted-foreground text-[11px]">
              One API, five styles.
            </p>
          </div>
          <Separator orientation="horizontal" />
          <div className="flex h-4 items-center gap-3 text-[11px] font-medium">
            <span>Docs</span>
            <Separator orientation="vertical" />
            <span>CLI</span>
            <Separator orientation="vertical" />
            <span>Themes</span>
          </div>
        </div>
      )
    },
  },
  {
    id: "avatar",
    title: "Avatar",
    primitive: "@base-ui/react/avatar",
    renderCell: (style) => {
      const AvatarSet = pick(AVATARS, style)
      return (
        <div className="flex items-center gap-3">
          <AvatarSet.Avatar>
            <AvatarSet.AvatarFallback>NF</AvatarSet.AvatarFallback>
          </AvatarSet.Avatar>
          <AvatarSet.Avatar className="size-11">
            <AvatarSet.AvatarFallback>PC</AvatarSet.AvatarFallback>
          </AvatarSet.Avatar>
          <AvatarSet.Avatar className="size-7">
            <AvatarSet.AvatarFallback className="text-[10px]">
              UI
            </AvatarSet.AvatarFallback>
          </AvatarSet.Avatar>
        </div>
      )
    },
  },
  {
    id: "alert",
    title: "Alert",
    primitive: "5-slot compound",
    renderCell: (style) => {
      const AlertSet = pick(ALERTS, style)
      return (
        <div className="flex flex-col gap-2.5 w-full">
          <AlertSet.Alert variant="default">
            <Info />
            <AlertSet.AlertTitle>Registry Ready</AlertSet.AlertTitle>
            <AlertSet.AlertDescription>
              70 items compiled with zero errors.
            </AlertSet.AlertDescription>
          </AlertSet.Alert>
          <AlertSet.Alert variant="destructive">
            <AlertCircle />
            <AlertSet.AlertTitle>Build Warning</AlertSet.AlertTitle>
            <AlertSet.AlertDescription>
              Missing variant fell back to outline.
            </AlertSet.AlertDescription>
          </AlertSet.Alert>
        </div>
      )
    },
  },
  {
    id: "progress",
    title: "Progress",
    primitive: "@base-ui/react/progress",
    renderCell: (style) => {
      const ProgressSet = pick(PROGRESSES, style)
      return (
        <div className="flex flex-col gap-3 w-full">
          <ProgressSet.Progress value={72}>
            <div className="flex items-center justify-between">
              <ProgressSet.ProgressLabel>Compiling</ProgressSet.ProgressLabel>
              <ProgressSet.ProgressValue />
            </div>
          </ProgressSet.Progress>
          <ProgressSet.Progress value={35} />
        </div>
      )
    },
  },
  {
    id: "skeleton",
    title: "Skeleton",
    primitive: "VariantRecipe (cva)",
    renderCell: (style) => {
      const Skeleton = pick(SKELETONS, style)
      return (
        <div className="flex items-center gap-3 w-full">
          <Skeleton className="size-10 shrink-0 rounded-full" />
          <div className="flex flex-col gap-2 flex-1">
            <Skeleton className="h-3.5 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
      )
    },
  },
  {
    id: "spinner",
    title: "Spinner",
    primitive: "lucide-react + cva",
    renderCell: (style) => {
      const Spinner = pick(SPINNERS, style)
      return (
        <div className="flex items-center gap-4">
          <Spinner className="size-3" />
          <Spinner />
          <Spinner className="size-6" />
        </div>
      )
    },
  },
  {
    id: "kbd",
    title: "Kbd",
    primitive: "VariantRecipe (cva)",
    renderCell: (style) => {
      const KbdSet = pick(KBDS, style)
      return (
        <div className="flex flex-wrap items-center gap-3">
          <KbdSet.KbdGroup>
            <KbdSet.Kbd>⌘</KbdSet.Kbd>
            <KbdSet.Kbd>K</KbdSet.Kbd>
          </KbdSet.KbdGroup>
          <KbdSet.KbdGroup>
            <KbdSet.Kbd>Ctrl</KbdSet.Kbd>
            <KbdSet.Kbd>Shift</KbdSet.Kbd>
            <KbdSet.Kbd>P</KbdSet.Kbd>
          </KbdSet.KbdGroup>
        </div>
      )
    },
  },
  {
    id: "empty",
    title: "Empty",
    primitive: "6-slot (@esvigy/react ready)",
    renderCell: (style) => {
      const EmptySet = pick(EMPTIES, style)
      const Button = pick(BUTTONS, style)
      return (
        <EmptySet.Empty className="w-full p-4 gap-3">
          <EmptySet.EmptyHeader>
            <EmptySet.EmptyMedia>
              <EmptyFolder
                animated
                color="var(--primary)"
                secondaryColor="var(--muted)"
                className="size-24"
              />
            </EmptySet.EmptyMedia>
            <EmptySet.EmptyTitle>No projects yet</EmptySet.EmptyTitle>
            <EmptySet.EmptyDescription>
              Create your first PolyCN workspace to begin.
            </EmptySet.EmptyDescription>
          </EmptySet.EmptyHeader>
          <EmptySet.EmptyContent>
            <Button size="sm">New Project</Button>
          </EmptySet.EmptyContent>
        </EmptySet.Empty>
      )
    },
  },
]

export default function SectionView({ filterId }: { filterId?: string | null }) {
  return <MatrixRows rows={ROWS} filterId={filterId} />
}
