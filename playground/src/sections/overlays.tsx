
import { MatrixRows } from "./matrix-table"
import { pick, type ComponentRow } from "./types"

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

import { Label as DefaultLabel } from "../generated/default/label"
import { Label as FrostedLabel } from "../generated/frosted/label"
import { Label as CrystalLabel } from "../generated/crystal/label"
import { Label as BrutalLabel } from "../generated/brutal/label"
import { Label as VanguardLabel } from "../generated/vanguard/label"

import * as DefaultAvatar from "../generated/default/avatar"
import * as FrostedAvatar from "../generated/frosted/avatar"
import * as CrystalAvatar from "../generated/crystal/avatar"
import * as BrutalAvatar from "../generated/brutal/avatar"
import * as VanguardAvatar from "../generated/vanguard/avatar"

import * as DefaultDialog from "../generated/default/dialog"
import * as FrostedDialog from "../generated/frosted/dialog"
import * as CrystalDialog from "../generated/crystal/dialog"
import * as BrutalDialog from "../generated/brutal/dialog"
import * as VanguardDialog from "../generated/vanguard/dialog"

import * as DefaultAlertDialog from "../generated/default/alert-dialog"
import * as FrostedAlertDialog from "../generated/frosted/alert-dialog"
import * as CrystalAlertDialog from "../generated/crystal/alert-dialog"
import * as BrutalAlertDialog from "../generated/brutal/alert-dialog"
import * as VanguardAlertDialog from "../generated/vanguard/alert-dialog"

import * as DefaultSheet from "../generated/default/sheet"
import * as FrostedSheet from "../generated/frosted/sheet"
import * as CrystalSheet from "../generated/crystal/sheet"
import * as BrutalSheet from "../generated/brutal/sheet"
import * as VanguardSheet from "../generated/vanguard/sheet"

import * as DefaultDrawer from "../generated/default/drawer"
import * as FrostedDrawer from "../generated/frosted/drawer"
import * as CrystalDrawer from "../generated/crystal/drawer"
import * as BrutalDrawer from "../generated/brutal/drawer"
import * as VanguardDrawer from "../generated/vanguard/drawer"

import * as DefaultPopover from "../generated/default/popover"
import * as FrostedPopover from "../generated/frosted/popover"
import * as CrystalPopover from "../generated/crystal/popover"
import * as BrutalPopover from "../generated/brutal/popover"
import * as VanguardPopover from "../generated/vanguard/popover"

import * as DefaultTooltip from "../generated/default/tooltip"
import * as FrostedTooltip from "../generated/frosted/tooltip"
import * as CrystalTooltip from "../generated/crystal/tooltip"
import * as BrutalTooltip from "../generated/brutal/tooltip"
import * as VanguardTooltip from "../generated/vanguard/tooltip"

import * as DefaultHoverCard from "../generated/default/hover-card"
import * as FrostedHoverCard from "../generated/frosted/hover-card"
import * as CrystalHoverCard from "../generated/crystal/hover-card"
import * as BrutalHoverCard from "../generated/brutal/hover-card"
import * as VanguardHoverCard from "../generated/vanguard/hover-card"

import * as DefaultDropdownMenu from "../generated/default/dropdown-menu"
import * as FrostedDropdownMenu from "../generated/frosted/dropdown-menu"
import * as CrystalDropdownMenu from "../generated/crystal/dropdown-menu"
import * as BrutalDropdownMenu from "../generated/brutal/dropdown-menu"
import * as VanguardDropdownMenu from "../generated/vanguard/dropdown-menu"

import * as DefaultContextMenu from "../generated/default/context-menu"
import * as FrostedContextMenu from "../generated/frosted/context-menu"
import * as CrystalContextMenu from "../generated/crystal/context-menu"
import * as BrutalContextMenu from "../generated/brutal/context-menu"
import * as VanguardContextMenu from "../generated/vanguard/context-menu"

import * as DefaultSelect from "../generated/default/select"
import * as FrostedSelect from "../generated/frosted/select"
import * as CrystalSelect from "../generated/crystal/select"
import * as BrutalSelect from "../generated/brutal/select"
import * as VanguardSelect from "../generated/vanguard/select"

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
const LABELS = {
  default: DefaultLabel,
  frosted: FrostedLabel,
  crystal: CrystalLabel,
  brutal: BrutalLabel,
  vanguard: VanguardLabel,
}
const AVATARS = {
  default: DefaultAvatar,
  frosted: FrostedAvatar,
  crystal: CrystalAvatar,
  brutal: BrutalAvatar,
  vanguard: VanguardAvatar,
}
const DIALOGS = {
  default: DefaultDialog,
  frosted: FrostedDialog,
  crystal: CrystalDialog,
  brutal: BrutalDialog,
  vanguard: VanguardDialog,
}
const ALERT_DIALOGS = {
  default: DefaultAlertDialog,
  frosted: FrostedAlertDialog,
  crystal: CrystalAlertDialog,
  brutal: BrutalAlertDialog,
  vanguard: VanguardAlertDialog,
}
const SHEETS = {
  default: DefaultSheet,
  frosted: FrostedSheet,
  crystal: CrystalSheet,
  brutal: BrutalSheet,
  vanguard: VanguardSheet,
}
const DRAWERS = {
  default: DefaultDrawer,
  frosted: FrostedDrawer,
  crystal: CrystalDrawer,
  brutal: BrutalDrawer,
  vanguard: VanguardDrawer,
}
const POPOVERS = {
  default: DefaultPopover,
  frosted: FrostedPopover,
  crystal: CrystalPopover,
  brutal: BrutalPopover,
  vanguard: VanguardPopover,
}
const TOOLTIPS = {
  default: DefaultTooltip,
  frosted: FrostedTooltip,
  crystal: CrystalTooltip,
  brutal: BrutalTooltip,
  vanguard: VanguardTooltip,
}
const HOVER_CARDS = {
  default: DefaultHoverCard,
  frosted: FrostedHoverCard,
  crystal: CrystalHoverCard,
  brutal: BrutalHoverCard,
  vanguard: VanguardHoverCard,
}
const DROPDOWN_MENUS = {
  default: DefaultDropdownMenu,
  frosted: FrostedDropdownMenu,
  crystal: CrystalDropdownMenu,
  brutal: BrutalDropdownMenu,
  vanguard: VanguardDropdownMenu,
}
const CONTEXT_MENUS = {
  default: DefaultContextMenu,
  frosted: FrostedContextMenu,
  crystal: CrystalContextMenu,
  brutal: BrutalContextMenu,
  vanguard: VanguardContextMenu,
}
const SELECTS = {
  default: DefaultSelect,
  frosted: FrostedSelect,
  crystal: CrystalSelect,
  brutal: BrutalSelect,
  vanguard: VanguardSelect,
}

export const ROWS: ComponentRow[] = [
  {
    id: "dialog",
    title: "Dialog",
    primitive: "@base-ui/react/dialog",
    renderCell: (style) => {
      const Dlg = pick(DIALOGS, style)
      const Button = pick(BUTTONS, style)
      const Input = pick(INPUTS, style)
      const Label = pick(LABELS, style)
      return (
        <Dlg.Dialog>
          <Dlg.DialogTrigger
            render={<Button variant="outline" size="sm">Open Dialog</Button>}
          />
          <Dlg.DialogContent>
            <Dlg.DialogHeader>
              <Dlg.DialogTitle>Edit Profile</Dlg.DialogTitle>
              <Dlg.DialogDescription>
                Update your PolyCN workspace settings below.
              </Dlg.DialogDescription>
            </Dlg.DialogHeader>
            <div className="grid gap-3">
              <div className="grid gap-1.5">
                <Label htmlFor={`dlg-name-${style}`}>Display Name</Label>
                <Input id={`dlg-name-${style}`} defaultValue="Nick Frost" />
              </div>
            </div>
            <Dlg.DialogFooter>
              <Dlg.DialogClose render={<Button variant="outline">Cancel</Button>} />
              <Dlg.DialogClose render={<Button>Save changes</Button>} />
            </Dlg.DialogFooter>
          </Dlg.DialogContent>
        </Dlg.Dialog>
      )
    },
  },
  {
    id: "alert-dialog",
    title: "Alert Dialog",
    primitive: "@base-ui/react/alert-dialog",
    renderCell: (style) => {
      const AD = pick(ALERT_DIALOGS, style)
      const Button = pick(BUTTONS, style)
      return (
        <AD.AlertDialog>
          <AD.AlertDialogTrigger
            render={
              <Button variant="destructive" size="sm">
                Delete Project
              </Button>
            }
          />
          <AD.AlertDialogContent>
            <AD.AlertDialogHeader>
              <AD.AlertDialogTitle>Are you absolutely sure?</AD.AlertDialogTitle>
              <AD.AlertDialogDescription>
                This action cannot be undone. This will permanently delete your
                project and remove its compiled registry items.
              </AD.AlertDialogDescription>
            </AD.AlertDialogHeader>
            <AD.AlertDialogFooter>
              <AD.AlertDialogCancel>Cancel</AD.AlertDialogCancel>
              <AD.AlertDialogAction variant="destructive">
                Continue
              </AD.AlertDialogAction>
            </AD.AlertDialogFooter>
          </AD.AlertDialogContent>
        </AD.AlertDialog>
      )
    },
  },
  {
    id: "sheet",
    title: "Sheet",
    primitive: "@base-ui/react/dialog",
    renderCell: (style) => {
      const Sh = pick(SHEETS, style)
      const Button = pick(BUTTONS, style)
      const Input = pick(INPUTS, style)
      const Label = pick(LABELS, style)
      return (
        <Sh.Sheet>
          <Sh.SheetTrigger
            render={<Button variant="outline" size="sm">Open Sheet</Button>}
          />
          <Sh.SheetContent side="right">
            <Sh.SheetHeader>
              <Sh.SheetTitle>Theme Settings</Sh.SheetTitle>
              <Sh.SheetDescription>
                Customize your active PolyCN style and tokens.
              </Sh.SheetDescription>
            </Sh.SheetHeader>
            <div className="grid gap-3 px-5">
              <div className="grid gap-1.5">
                <Label htmlFor={`sh-name-${style}`}>Registry Namespace</Label>
                <Input id={`sh-name-${style}`} defaultValue="@polycn" />
              </div>
            </div>
            <Sh.SheetFooter>
              <Sh.SheetClose render={<Button>Apply</Button>} />
              <Sh.SheetClose render={<Button variant="outline">Close</Button>} />
            </Sh.SheetFooter>
          </Sh.SheetContent>
        </Sh.Sheet>
      )
    },
  },
  {
    id: "drawer",
    title: "Drawer",
    primitive: "@base-ui/react/drawer",
    renderCell: (style) => {
      const Dr = pick(DRAWERS, style)
      const Button = pick(BUTTONS, style)
      return (
        <Dr.Drawer>
          <Dr.DrawerTrigger
            render={<Button variant="outline" size="sm">Open Drawer</Button>}
          />
          <Dr.DrawerContent>
            <div className="mx-auto w-full max-w-sm">
              <Dr.DrawerHeader>
                <Dr.DrawerTitle>Move Goal</Dr.DrawerTitle>
                <Dr.DrawerDescription>
                  Swipe down or click close to dismiss this Base UI drawer.
                </Dr.DrawerDescription>
              </Dr.DrawerHeader>
              <Dr.DrawerFooter>
                <Dr.DrawerClose render={<Button>Confirm</Button>} />
                <Dr.DrawerClose
                  render={<Button variant="outline">Cancel</Button>}
                />
              </Dr.DrawerFooter>
            </div>
          </Dr.DrawerContent>
        </Dr.Drawer>
      )
    },
  },
  {
    id: "popover",
    title: "Popover",
    primitive: "@base-ui/react/popover",
    renderCell: (style) => {
      const Pop = pick(POPOVERS, style)
      const Button = pick(BUTTONS, style)
      const Input = pick(INPUTS, style)
      const Label = pick(LABELS, style)
      return (
        <Pop.Popover>
          <Pop.PopoverTrigger
            render={<Button variant="outline" size="sm">Open Popover</Button>}
          />
          <Pop.PopoverContent>
            <Pop.PopoverHeader>
              <Pop.PopoverTitle>Dimensions</Pop.PopoverTitle>
              <Pop.PopoverDescription>
                Set the width for this layer.
              </Pop.PopoverDescription>
            </Pop.PopoverHeader>
            <div className="grid gap-2">
              <Label htmlFor={`pop-w-${style}`}>Width</Label>
              <Input id={`pop-w-${style}`} defaultValue="100%" />
            </div>
          </Pop.PopoverContent>
        </Pop.Popover>
      )
    },
  },
  {
    id: "tooltip",
    title: "Tooltip",
    primitive: "@base-ui/react/tooltip",
    renderCell: (style) => {
      const TT = pick(TOOLTIPS, style)
      const Button = pick(BUTTONS, style)
      return (
        <TT.TooltipProvider>
          <TT.Tooltip>
            <TT.TooltipTrigger
              render={<Button variant="outline" size="sm">Hover me</Button>}
            />
            <TT.TooltipContent>
              <span>Add to library</span>
            </TT.TooltipContent>
          </TT.Tooltip>
        </TT.TooltipProvider>
      )
    },
  },
  {
    id: "hover-card",
    title: "Hover Card",
    primitive: "@base-ui/react/preview-card",
    renderCell: (style) => {
      const HC = pick(HOVER_CARDS, style)
      const Button = pick(BUTTONS, style)
      const AvatarSet = pick(AVATARS, style)
      return (
        <HC.HoverCard>
          <HC.HoverCardTrigger
            render={<Button variant="link" size="sm">@polycn</Button>}
          />
          <HC.HoverCardContent>
            <div className="flex gap-3">
              <AvatarSet.Avatar>
                <AvatarSet.AvatarFallback>PC</AvatarSet.AvatarFallback>
              </AvatarSet.Avatar>
              <div className="space-y-1">
                <h4 className="text-xs font-semibold">@polycn</h4>
                <p className="text-xs text-muted-foreground">
                  One component contract. Five interchangeable aesthetic forms.
                </p>
              </div>
            </div>
          </HC.HoverCardContent>
        </HC.HoverCard>
      )
    },
  },
  {
    id: "dropdown-menu",
    title: "Dropdown Menu",
    primitive: "@base-ui/react/menu",
    renderCell: (style) => {
      const DM = pick(DROPDOWN_MENUS, style)
      const Button = pick(BUTTONS, style)
      return (
        <DM.DropdownMenu>
          <DM.DropdownMenuTrigger
            render={<Button variant="outline" size="sm">Open Menu</Button>}
          />
          <DM.DropdownMenuContent>
            <DM.DropdownMenuGroup>
              <DM.DropdownMenuLabel>My Account</DM.DropdownMenuLabel>
              <DM.DropdownMenuItem>
                Profile <DM.DropdownMenuShortcut>⇧⌘P</DM.DropdownMenuShortcut>
              </DM.DropdownMenuItem>
              <DM.DropdownMenuItem>
                Settings <DM.DropdownMenuShortcut>⌘S</DM.DropdownMenuShortcut>
              </DM.DropdownMenuItem>
            </DM.DropdownMenuGroup>
            <DM.DropdownMenuSeparator />
            <DM.DropdownMenuItem variant="destructive">
              Log out
            </DM.DropdownMenuItem>
          </DM.DropdownMenuContent>
        </DM.DropdownMenu>
      )
    },
  },
  {
    id: "context-menu",
    title: "Context Menu",
    primitive: "@base-ui/react/context-menu",
    renderCell: (style) => {
      const CM = pick(CONTEXT_MENUS, style)
      const areaCls =
        style === "brutal"
          ? "flex h-16 w-full items-center justify-center rounded-[var(--poly-brutal-radius,0px)] border-2 border-dashed border-foreground text-xs font-bold uppercase"
          : style === "vanguard"
            ? "flex h-16 w-full items-center justify-center rounded-none border border-dashed border-primary/60 font-mono text-[11px] uppercase tracking-widest text-primary"
            : "flex h-16 w-full items-center justify-center rounded-lg border border-dashed border-border text-xs text-muted-foreground"
      return (
        <CM.ContextMenu>
          <CM.ContextMenuTrigger className={areaCls}>
            Right click here
          </CM.ContextMenuTrigger>
          <CM.ContextMenuContent>
            <CM.ContextMenuItem>
              Back <CM.ContextMenuShortcut>⌘[</CM.ContextMenuShortcut>
            </CM.ContextMenuItem>
            <CM.ContextMenuItem>
              Reload <CM.ContextMenuShortcut>⌘R</CM.ContextMenuShortcut>
            </CM.ContextMenuItem>
            <CM.ContextMenuSeparator />
            <CM.ContextMenuItem variant="destructive">Delete</CM.ContextMenuItem>
          </CM.ContextMenuContent>
        </CM.ContextMenu>
      )
    },
  },
  {
    id: "select",
    title: "Select",
    primitive: "@base-ui/react/select",
    renderCell: (style) => {
      const Sel = pick(SELECTS, style)
      return (
        <Sel.Select defaultValue="crystal">
          <Sel.SelectTrigger className="w-40">
            <Sel.SelectValue placeholder="Pick a style" />
          </Sel.SelectTrigger>
          <Sel.SelectContent>
            <Sel.SelectGroup>
              <Sel.SelectLabel>Design Styles</Sel.SelectLabel>
              <Sel.SelectItem value="default">Default</Sel.SelectItem>
              <Sel.SelectItem value="frosted">Frosted</Sel.SelectItem>
              <Sel.SelectItem value="crystal">Crystal</Sel.SelectItem>
              <Sel.SelectItem value="brutal">Brutal</Sel.SelectItem>
              <Sel.SelectItem value="vanguard">Vanguard</Sel.SelectItem>
            </Sel.SelectGroup>
          </Sel.SelectContent>
        </Sel.Select>
      )
    },
  },
]

export default function SectionView({ filterId }: { filterId?: string | null }) {
  return <MatrixRows rows={ROWS} filterId={filterId} />
}
