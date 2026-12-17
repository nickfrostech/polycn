import { Home, Settings } from "lucide-react"

import { MatrixRows } from "./matrix-table"
import { pick, type ComponentRow } from "./types"

import * as DefaultSonner from "../generated/default/sonner"
import * as FrostedSonner from "../generated/frosted/sonner"
import * as CrystalSonner from "../generated/crystal/sonner"
import * as BrutalSonner from "../generated/brutal/sonner"
import * as VanguardSonner from "../generated/vanguard/sonner"

import { Button as DefaultButton } from "../generated/default/button"
import { Button as FrostedButton } from "../generated/frosted/button"
import { Button as CrystalButton } from "../generated/crystal/button"
import { Button as BrutalButton } from "../generated/brutal/button"
import { Button as VanguardButton } from "../generated/vanguard/button"

import { Separator as DefaultSeparator } from "../generated/default/separator"
import { Separator as FrostedSeparator } from "../generated/frosted/separator"
import { Separator as CrystalSeparator } from "../generated/crystal/separator"
import { Separator as BrutalSeparator } from "../generated/brutal/separator"
import { Separator as VanguardSeparator } from "../generated/vanguard/separator"

import * as DefaultTable from "../generated/default/table"
import * as FrostedTable from "../generated/frosted/table"
import * as CrystalTable from "../generated/crystal/table"
import * as BrutalTable from "../generated/brutal/table"
import * as VanguardTable from "../generated/vanguard/table"

import * as DefaultPagination from "../generated/default/pagination"
import * as FrostedPagination from "../generated/frosted/pagination"
import * as CrystalPagination from "../generated/crystal/pagination"
import * as BrutalPagination from "../generated/brutal/pagination"
import * as VanguardPagination from "../generated/vanguard/pagination"

import * as DefaultScrollArea from "../generated/default/scroll-area"
import * as FrostedScrollArea from "../generated/frosted/scroll-area"
import * as CrystalScrollArea from "../generated/crystal/scroll-area"
import * as BrutalScrollArea from "../generated/brutal/scroll-area"
import * as VanguardScrollArea from "../generated/vanguard/scroll-area"

import * as DefaultAspectRatio from "../generated/default/aspect-ratio"
import * as FrostedAspectRatio from "../generated/frosted/aspect-ratio"
import * as CrystalAspectRatio from "../generated/crystal/aspect-ratio"
import * as BrutalAspectRatio from "../generated/brutal/aspect-ratio"
import * as VanguardAspectRatio from "../generated/vanguard/aspect-ratio"

import * as DefaultMenubar from "../generated/default/menubar"
import * as FrostedMenubar from "../generated/frosted/menubar"
import * as CrystalMenubar from "../generated/crystal/menubar"
import * as BrutalMenubar from "../generated/brutal/menubar"
import * as VanguardMenubar from "../generated/vanguard/menubar"

import * as DefaultNavigationMenu from "../generated/default/navigation-menu"
import * as FrostedNavigationMenu from "../generated/frosted/navigation-menu"
import * as CrystalNavigationMenu from "../generated/crystal/navigation-menu"
import * as BrutalNavigationMenu from "../generated/brutal/navigation-menu"
import * as VanguardNavigationMenu from "../generated/vanguard/navigation-menu"

import * as DefaultTypography from "../generated/default/typography"
import * as FrostedTypography from "../generated/frosted/typography"
import * as CrystalTypography from "../generated/crystal/typography"
import * as BrutalTypography from "../generated/brutal/typography"
import * as VanguardTypography from "../generated/vanguard/typography"

import * as DefaultToast from "../generated/default/toast"
import * as FrostedToast from "../generated/frosted/toast"
import * as CrystalToast from "../generated/crystal/toast"
import * as BrutalToast from "../generated/brutal/toast"
import * as VanguardToast from "../generated/vanguard/toast"

import * as DefaultResizable from "../generated/default/resizable"
import * as FrostedResizable from "../generated/frosted/resizable"
import * as CrystalResizable from "../generated/crystal/resizable"
import * as BrutalResizable from "../generated/brutal/resizable"
import * as VanguardResizable from "../generated/vanguard/resizable"

import * as DefaultSidebar from "../generated/default/sidebar"
import * as FrostedSidebar from "../generated/frosted/sidebar"
import * as CrystalSidebar from "../generated/crystal/sidebar"
import * as BrutalSidebar from "../generated/brutal/sidebar"
import * as VanguardSidebar from "../generated/vanguard/sidebar"

const BUTTONS = {
  default: DefaultButton,
  frosted: FrostedButton,
  crystal: CrystalButton,
  brutal: BrutalButton,
  vanguard: VanguardButton,
}
const SEPARATORS = {
  default: DefaultSeparator,
  frosted: FrostedSeparator,
  crystal: CrystalSeparator,
  brutal: BrutalSeparator,
  vanguard: VanguardSeparator,
}
const TABLES = {
  default: DefaultTable,
  frosted: FrostedTable,
  crystal: CrystalTable,
  brutal: BrutalTable,
  vanguard: VanguardTable,
}
const PAGINATIONS = {
  default: DefaultPagination,
  frosted: FrostedPagination,
  crystal: CrystalPagination,
  brutal: BrutalPagination,
  vanguard: VanguardPagination,
}
const SCROLL_AREAS = {
  default: DefaultScrollArea,
  frosted: FrostedScrollArea,
  crystal: CrystalScrollArea,
  brutal: BrutalScrollArea,
  vanguard: VanguardScrollArea,
}
const ASPECT_RATIOS = {
  default: DefaultAspectRatio,
  frosted: FrostedAspectRatio,
  crystal: CrystalAspectRatio,
  brutal: BrutalAspectRatio,
  vanguard: VanguardAspectRatio,
}
const MENUBARS = {
  default: DefaultMenubar,
  frosted: FrostedMenubar,
  crystal: CrystalMenubar,
  brutal: BrutalMenubar,
  vanguard: VanguardMenubar,
}
const NAVIGATION_MENUS = {
  default: DefaultNavigationMenu,
  frosted: FrostedNavigationMenu,
  crystal: CrystalNavigationMenu,
  brutal: BrutalNavigationMenu,
  vanguard: VanguardNavigationMenu,
}
const TYPOGRAPHIES = {
  default: DefaultTypography,
  frosted: FrostedTypography,
  crystal: CrystalTypography,
  brutal: BrutalTypography,
  vanguard: VanguardTypography,
}
const TOASTS = {
  default: DefaultToast,
  frosted: FrostedToast,
  crystal: CrystalToast,
  brutal: BrutalToast,
  vanguard: VanguardToast,
}
const RESIZABLES = {
  default: DefaultResizable,
  frosted: FrostedResizable,
  crystal: CrystalResizable,
  brutal: BrutalResizable,
  vanguard: VanguardResizable,
}
const SIDEBARS = {
  default: DefaultSidebar,
  frosted: FrostedSidebar,
  crystal: CrystalSidebar,
  brutal: BrutalSidebar,
  vanguard: VanguardSidebar,
}

export const ROWS: ComponentRow[] = [
  {
    id: "table",
    title: "Table",
    primitive: "<table>",
    renderCell: (style) => {
      const T = pick(TABLES, style)
      return (
        <T.Table>
          <T.TableHeader>
            <T.TableRow>
              <T.TableHead>ID</T.TableHead>
              <T.TableHead>Status</T.TableHead>
              <T.TableHead className="text-right">Amount</T.TableHead>
            </T.TableRow>
          </T.TableHeader>
          <T.TableBody>
            <T.TableRow>
              <T.TableCell className="font-medium">INV-01</T.TableCell>
              <T.TableCell>Paid</T.TableCell>
              <T.TableCell className="text-right">$250</T.TableCell>
            </T.TableRow>
            <T.TableRow>
              <T.TableCell className="font-medium">INV-02</T.TableCell>
              <T.TableCell>Pending</T.TableCell>
              <T.TableCell className="text-right">$150</T.TableCell>
            </T.TableRow>
          </T.TableBody>
        </T.Table>
      )
    },
  },
  {
    id: "pagination",
    title: "Pagination",
    primitive: "React + Button",
    renderCell: (style) => {
      const P = pick(PAGINATIONS, style)
      return (
        <P.Pagination>
          <P.PaginationContent>
            <P.PaginationItem>
              <P.PaginationPrevious href="#prev" text="" />
            </P.PaginationItem>
            <P.PaginationItem>
              <P.PaginationLink href="#1">1</P.PaginationLink>
            </P.PaginationItem>
            <P.PaginationItem>
              <P.PaginationLink href="#2" isActive>
                2
              </P.PaginationLink>
            </P.PaginationItem>
            <P.PaginationItem>
              <P.PaginationEllipsis />
            </P.PaginationItem>
            <P.PaginationItem>
              <P.PaginationNext href="#next" text="" />
            </P.PaginationItem>
          </P.PaginationContent>
        </P.Pagination>
      )
    },
  },
  {
    id: "scroll-area",
    title: "Scroll Area",
    primitive: "@base-ui/react/scroll-area",
    renderCell: (style) => {
      const SA = pick(SCROLL_AREAS, style)
      const Sep = pick(SEPARATORS, style)
      const tags = ["v1.0.0", "v1.1.0", "v1.2.0", "v1.3.0", "v1.4.0", "v1.5.0"]
      return (
        <SA.ScrollArea className="h-28 w-full">
          <div className="p-3">
            <h4 className="mb-2 text-xs font-semibold">Releases</h4>
            {tags.map((tag, i) => (
              <div key={tag}>
                <div className="text-xs py-1">{tag}</div>
                {i < tags.length - 1 && <Sep className="my-1" />}
              </div>
            ))}
          </div>
        </SA.ScrollArea>
      )
    },
  },
  {
    id: "aspect-ratio",
    title: "Aspect Ratio",
    primitive: "CSS aspect-ratio",
    renderCell: (style) => {
      const AR = pick(ASPECT_RATIOS, style)
      return (
        <AR.AspectRatio ratio={16 / 9} className="w-full">
          <div className="flex size-full items-center justify-center bg-primary/10 text-xs font-semibold text-primary">
            16 : 9
          </div>
        </AR.AspectRatio>
      )
    },
  },
  {
    id: "menubar",
    title: "Menubar",
    primitive: "@base-ui/react/menubar",
    renderCell: (style) => {
      const MB = pick(MENUBARS, style)
      return (
        <MB.Menubar>
          <MB.MenubarMenu>
            <MB.MenubarTrigger>File</MB.MenubarTrigger>
            <MB.MenubarContent>
              <MB.MenubarItem>
                New Tab <MB.MenubarShortcut>⌘T</MB.MenubarShortcut>
              </MB.MenubarItem>
              <MB.MenubarSeparator />
              <MB.MenubarItem>Print</MB.MenubarItem>
            </MB.MenubarContent>
          </MB.MenubarMenu>
          <MB.MenubarMenu>
            <MB.MenubarTrigger>Edit</MB.MenubarTrigger>
            <MB.MenubarContent>
              <MB.MenubarItem>Undo</MB.MenubarItem>
              <MB.MenubarItem>Redo</MB.MenubarItem>
            </MB.MenubarContent>
          </MB.MenubarMenu>
        </MB.Menubar>
      )
    },
  },
  {
    id: "navigation-menu",
    title: "Navigation Menu",
    primitive: "@base-ui/react/navigation-menu",
    renderCell: (style) => {
      const NM = pick(NAVIGATION_MENUS, style)
      return (
        <NM.NavigationMenu>
          <NM.NavigationMenuList>
            <NM.NavigationMenuItem>
              <NM.NavigationMenuTrigger>Docs</NM.NavigationMenuTrigger>
              <NM.NavigationMenuContent>
                <div className="grid w-48 gap-1">
                  <NM.NavigationMenuLink href="#intro">
                    Introduction
                  </NM.NavigationMenuLink>
                  <NM.NavigationMenuLink href="#styles">
                    Design Styles
                  </NM.NavigationMenuLink>
                </div>
              </NM.NavigationMenuContent>
            </NM.NavigationMenuItem>
            <NM.NavigationMenuItem>
              <NM.NavigationMenuLink href="#cli">CLI</NM.NavigationMenuLink>
            </NM.NavigationMenuItem>
          </NM.NavigationMenuList>
        </NM.NavigationMenu>
      )
    },
  },
  {
    id: "typography",
    title: "Typography",
    primitive: "Semantic HTML",
    renderCell: (style) => {
      const Typo = pick(TYPOGRAPHIES, style)
      return (
        <div className="space-y-1.5">
          <Typo.TypographyH4>PolyCN System</Typo.TypographyH4>
          <Typo.TypographyMuted>
            Use <Typo.TypographyInlineCode>polycn add</Typo.TypographyInlineCode>{" "}
            to install components.
          </Typo.TypographyMuted>
        </div>
      )
    },
  },
  {
    id: "toast",
    title: "Toast",
    primitive: "@base-ui/react/toast",
    renderCell: (style) => {
      const T = pick(TOASTS, style)
      const Button = pick(BUTTONS, style)
      return (
        <T.Toaster>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              T.toast.add({
                title: `PolyCN ${style}`,
                description: "Toast notification triggered.",
                type: "success",
              })
            }
          >
            Show Toast
          </Button>
        </T.Toaster>
      )
    },
  },
  {
    id: "resizable",
    title: "Resizable",
    primitive: "react-resizable-panels",
    renderCell: (style) => {
      const R = pick(RESIZABLES, style)
      return (
        <R.ResizablePanelGroup orientation="horizontal" className="h-24 w-full">
          <R.ResizablePanel defaultSize="45%" minSize="25%">
            <div className="flex h-full items-center justify-center p-2 text-xs font-medium">
              Nav
            </div>
          </R.ResizablePanel>
          <R.ResizableHandle withHandle />
          <R.ResizablePanel defaultSize="55%" minSize="25%">
            <div className="flex h-full items-center justify-center p-2 text-xs font-medium">
              Content
            </div>
          </R.ResizablePanel>
        </R.ResizablePanelGroup>
      )
    },
  },
  {
    id: "sidebar",
    title: "Sidebar",
    primitive: "React + Sheet + Tooltip",
    renderCell: (style) => {
      const SB = pick(SIDEBARS, style)
      return (
        <SB.SidebarProvider className="min-h-0">
          <SB.Sidebar collapsible="none" className="w-full">
            <SB.SidebarContent>
              <SB.SidebarGroup>
                <SB.SidebarGroupLabel>Workspace</SB.SidebarGroupLabel>
                <SB.SidebarGroupContent>
                  <SB.SidebarMenu>
                    <SB.SidebarMenuItem>
                      <SB.SidebarMenuButton isActive>
                        <Home />
                        <span>Overview</span>
                        <SB.SidebarMenuBadge>5</SB.SidebarMenuBadge>
                      </SB.SidebarMenuButton>
                    </SB.SidebarMenuItem>
                    <SB.SidebarMenuItem>
                      <SB.SidebarMenuButton>
                        <Settings />
                        <span>Settings</span>
                      </SB.SidebarMenuButton>
                    </SB.SidebarMenuItem>
                  </SB.SidebarMenu>
                </SB.SidebarGroupContent>
              </SB.SidebarGroup>
            </SB.SidebarContent>
          </SB.Sidebar>
        </SB.SidebarProvider>
      )
    },
  },
  {
    id: "sonner",
    title: "Sonner",
    primitive: "sonner",
    renderCell: (style) => {
      const S = pick(SONNERS, style)
      const Button = pick(BUTTONS, style)
      return (
        <div>
          <S.Toaster id={style} />
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              S.toast.success(`PolyCN ${style}`, {
                toasterId: style,
                description: "Sonner toast triggered.",
              })
            }
          >
            Trigger Sonner
          </Button>
        </div>
      )
    },
  },
]

const SONNERS = {
  default: DefaultSonner,
  frosted: FrostedSonner,
  crystal: CrystalSonner,
  brutal: BrutalSonner,
  vanguard: VanguardSonner,
}

export default function SectionView({ filterId }: { filterId?: string | null }) {
  return <MatrixRows rows={ROWS} filterId={filterId} />
}
