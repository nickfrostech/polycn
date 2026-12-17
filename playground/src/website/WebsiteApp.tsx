import { useEffect, useState } from "react"
import {
  BookOpen,
  Bot,
  Component,
  FolderKanban,
  LayoutDashboard,
  Layers,
  Moon,
  Palette,
  Sliders,
  Sparkles,
  Sun,
} from "lucide-react"

import { PolycnLogo } from "../components/PolycnLogo"
import { SiteHeader } from "../components/SiteHeader"
import type { ColorTheme, RadiusSize } from "../home/StyleDock"
import { STYLES, type StyleId } from "../sections/types"
import { loadStyleKit, type StyleKit } from "./kits"
import { CopilotView } from "./views/CopilotView"
import { FormsView } from "./views/FormsView"
import { OverlaysView } from "./views/OverlaysView"
import { OverviewView } from "./views/OverviewView"
import { ProjectsView } from "./views/ProjectsView"

type PageId = "overview" | "projects" | "copilot" | "forms" | "overlays" | "all"

const PALETTES: { id: ColorTheme; label: string; swatch: string }[] = [
  { id: "zinc", label: "Zinc", swatch: "bg-neutral-800 dark:bg-neutral-200" },
  { id: "violet", label: "Violet", swatch: "bg-purple-600" },
  { id: "emerald", label: "Emerald", swatch: "bg-emerald-600" },
  { id: "amber", label: "Amber", swatch: "bg-amber-500" },
  { id: "rose", label: "Rose", swatch: "bg-rose-500" },
]

const RADII: { id: RadiusSize; label: string; title: string }[] = [
  { id: "sm", label: "S", title: "Small radius" },
  { id: "md", label: "M", title: "Medium radius" },
  { id: "lg", label: "L", title: "Large radius" },
]

const PAGE_BG: Record<StyleId, string> = {
  default: "bg-background",
  frosted:
    "bg-[radial-gradient(circle_at_15%_12%,rgba(168,85,247,0.09),transparent_42%),radial-gradient(circle_at_85%_20%,rgba(56,189,248,0.09),transparent_42%)] bg-background",
  crystal:
    "bg-[radial-gradient(circle_at_15%_14%,rgba(168,85,247,0.16),transparent_42%),radial-gradient(circle_at_85%_22%,rgba(14,165,233,0.15),transparent_42%),radial-gradient(circle_at_50%_88%,rgba(236,72,153,0.10),transparent_48%)] bg-background",
  brutal: "bg-background",
  vanguard: "bg-background",
}

const PAGES: { id: PageId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "projects", label: "Projects & Data", icon: FolderKanban },
  { id: "copilot", label: "AI Copilot", icon: Bot },
  { id: "forms", label: "Forms & Settings", icon: Sliders },
  { id: "overlays", label: "Overlays & Menus", icon: Layers },
  { id: "all", label: "All Sections", icon: Sparkles },
]

export default function WebsiteApp({
  onNavigate,
  isDark: controlledDark,
  onToggleDark,
}: {
  onNavigate: (path: string) => void
  isDark?: boolean
  onToggleDark?: () => void
}) {
  const [style, setStyle] = useState<StyleId>("default")
  const [colorTheme, setColorTheme] = useState<ColorTheme>("zinc")
  const [radiusSize, setRadiusSize] = useState<RadiusSize>("md")
  const [localDark, setLocalDark] = useState(false)
  const isDark = controlledDark ?? localDark
  const toggleDark = () => {
    if (onToggleDark) {
      onToggleDark()
    } else {
      setLocalDark((d) => !d)
    }
  }
  const [page, setPage] = useState<PageId>("overview")
  const [loadedState, setLoadedState] = useState<{
    style: StyleId
    kit: StyleKit
  } | null>(null)

  useEffect(() => {
    let active = true
    loadStyleKit(style).then((loaded) => {
      if (active) {
        setLoadedState({ style, kit: loaded })
      }
    })
    return () => {
      active = false
    }
  }, [style])

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark)
  }, [isDark])

  useEffect(() => {
    document.documentElement.style.removeProperty("--poly-brutal-radius")
    document.documentElement.setAttribute("data-radius", radiusSize)
  }, [radiusSize])

  useEffect(() => {
    const root = document.documentElement
    if (colorTheme === "zinc") {
      root.removeAttribute("data-theme")
    } else {
      root.setAttribute("data-theme", colorTheme)
    }
  }, [colorTheme])

  const kit = loadedState?.kit ?? null
  const isSwitching = loadedState !== null && loadedState.style !== style

  if (!kit) {
    return (
      <div className="min-h-screen bg-background pt-14 text-foreground">
        <SiteHeader
          pathname="/examples"
          onNavigate={onNavigate}
          isDark={isDark}
          onToggleDark={toggleDark}
        />
        <div className="flex min-h-[calc(100vh-3.5rem)] items-center justify-center text-sm text-muted-foreground">
          Loading {style} workspace...
        </div>
      </div>
    )
  }

  const {
    Avatar,
    Badge,
    Breadcrumb,
    Button,
    DropdownMenu,
    Menubar,
    NavigationMenu,
    Separator,
    Sidebar,
    Switch,
  } = kit

  const activePageMeta = PAGES.find((p) => p.id === page) ?? PAGES[0]

  return (
    <div
      className={`min-h-screen pt-14 text-foreground transition-colors ${PAGE_BG[style]}`}
    >
      <SiteHeader
        pathname="/examples"
        onNavigate={onNavigate}
        isDark={isDark}
        onToggleDark={toggleDark}
      />

      <Sidebar.SidebarProvider>
        <div className="flex min-h-[calc(100vh-3.5rem)] w-full">
          {/* Persistent Style-Switching Sidebar (desktop) */}
          <Sidebar.Sidebar
            collapsible="none"
            className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-64 shrink-0 overflow-y-auto lg:flex"
          >
            <Sidebar.SidebarHeader className="p-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <PolycnLogo className="size-6 shrink-0 text-foreground" />
                  <div>
                    <div className="text-xs font-semibold leading-none">
                      PolyCN Workspace
                    </div>
                    <div className="mt-0.5 text-[10px] text-muted-foreground">
                      Live multi-style example
                    </div>
                  </div>
                </div>
              </div>
            </Sidebar.SidebarHeader>

            <Sidebar.SidebarSeparator />

            <Sidebar.SidebarContent>
              {/* Live Style Switcher */}
              <Sidebar.SidebarGroup>
                <Sidebar.SidebarGroupLabel>
                  Design Style
                </Sidebar.SidebarGroupLabel>
                <Sidebar.SidebarGroupContent>
                  <Sidebar.SidebarMenu>
                    {STYLES.map((s) => {
                      const Icon = s.icon
                      return (
                        <Sidebar.SidebarMenuItem key={s.id}>
                          <Sidebar.SidebarMenuButton
                            isActive={style === s.id}
                            onClick={() => setStyle(s.id)}
                          >
                            <Icon />
                            <span>{s.label}</span>
                            <Sidebar.SidebarMenuBadge>
                              {s.category}
                            </Sidebar.SidebarMenuBadge>
                          </Sidebar.SidebarMenuButton>
                        </Sidebar.SidebarMenuItem>
                      )
                    })}
                  </Sidebar.SidebarMenu>
                </Sidebar.SidebarGroupContent>
              </Sidebar.SidebarGroup>

              <Sidebar.SidebarSeparator />

              {/* Color Palette, Radius & Mode */}
              <Sidebar.SidebarGroup>
                <Sidebar.SidebarGroupLabel>
                  <Palette className="mr-1.5 size-3.5" />
                  Appearance
                </Sidebar.SidebarGroupLabel>
                <Sidebar.SidebarGroupContent className="space-y-3.5 px-2 pt-1">
                  {/* Nameless Color Circles */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-muted-foreground">
                      Color
                    </span>
                    <div className="flex items-center gap-1">
                      {PALETTES.map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setColorTheme(p.id)}
                          title={p.label}
                          aria-label={`Use ${p.label} palette`}
                          className={`flex size-6 items-center justify-center rounded-full border transition-transform hover:scale-110 ${
                            colorTheme === p.id
                              ? "scale-110 border-foreground"
                              : "border-transparent"
                          }`}
                        >
                          <span className={`size-3.5 rounded-full ${p.swatch}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Global Radius S / M / L */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-muted-foreground">
                      Radius
                    </span>
                    <div
                      className="flex items-center gap-1"
                      role="group"
                      aria-label="Border radius"
                    >
                      {RADII.map((r) => (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => setRadiusSize(r.id)}
                          title={r.title}
                          aria-label={r.title}
                          className={`flex size-6 items-center justify-center rounded-full text-xs font-medium transition-colors ${
                            radiusSize === r.id
                              ? "bg-foreground text-background"
                              : "text-muted-foreground hover:bg-muted hover:text-foreground"
                          }`}
                        >
                          {r.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Dark Mode */}
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      {isDark ? (
                        <Moon className="size-3.5" />
                      ) : (
                        <Sun className="size-3.5" />
                      )}
                      {isDark ? "Dark Mode" : "Light Mode"}
                    </span>
                    <Switch.Switch
                      checked={isDark}
                      onCheckedChange={toggleDark}
                      aria-label="Toggle dark mode"
                    />
                  </div>
                </Sidebar.SidebarGroupContent>
              </Sidebar.SidebarGroup>

              <Sidebar.SidebarSeparator />

              {/* Workspace Views */}
              <Sidebar.SidebarGroup>
                <Sidebar.SidebarGroupLabel>Views</Sidebar.SidebarGroupLabel>
                <Sidebar.SidebarGroupContent>
                  <Sidebar.SidebarMenu>
                    {PAGES.map((p) => {
                      const Icon = p.icon
                      return (
                        <Sidebar.SidebarMenuItem key={p.id}>
                          <Sidebar.SidebarMenuButton
                            isActive={page === p.id}
                            onClick={() => setPage(p.id)}
                          >
                            <Icon />
                            <span>{p.label}</span>
                          </Sidebar.SidebarMenuButton>
                        </Sidebar.SidebarMenuItem>
                      )
                    })}
                  </Sidebar.SidebarMenu>
                </Sidebar.SidebarGroupContent>
              </Sidebar.SidebarGroup>
            </Sidebar.SidebarContent>

            <Sidebar.SidebarFooter className="space-y-1.5 p-3">
              <Button.Button
                variant="outline"
                size="sm"
                className="w-full"
                onClick={() => onNavigate("/components")}
              >
                <Component className="size-3.5" />
                Browse Components
              </Button.Button>
              <Button.Button
                variant="ghost"
                size="sm"
                className="w-full"
                onClick={() => onNavigate("/docs")}
              >
                <BookOpen className="size-3.5" />
                Documentation
              </Button.Button>
            </Sidebar.SidebarFooter>
          </Sidebar.Sidebar>

          {/* Main Workspace Area */}
          <div className="flex min-w-0 flex-1 flex-col">
            {/* Workspace Sub-Header (pinned cleanly below SiteHeader at top-14) */}
            <div className="sticky top-14 z-20 border-b border-border/60 bg-background/85 backdrop-blur-md">
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
                <div className="flex flex-wrap items-center gap-4">
                  <Breadcrumb.Breadcrumb>
                    <Breadcrumb.BreadcrumbList>
                      <Breadcrumb.BreadcrumbItem>
                        <Breadcrumb.BreadcrumbLink
                          href="/examples"
                          onClick={(e) => {
                            e.preventDefault()
                            setPage("overview")
                          }}
                        >
                          Examples
                        </Breadcrumb.BreadcrumbLink>
                      </Breadcrumb.BreadcrumbItem>
                      <Breadcrumb.BreadcrumbSeparator />
                      <Breadcrumb.BreadcrumbItem>
                        <Breadcrumb.BreadcrumbPage>
                          {activePageMeta.label}
                        </Breadcrumb.BreadcrumbPage>
                      </Breadcrumb.BreadcrumbItem>
                    </Breadcrumb.BreadcrumbList>
                  </Breadcrumb.Breadcrumb>

                  <Separator.Separator
                    orientation="vertical"
                    className="hidden h-5 sm:block"
                  />

                  <div className="hidden sm:block">
                    <Menubar.Menubar>
                      <Menubar.MenubarMenu>
                        <Menubar.MenubarTrigger>View</Menubar.MenubarTrigger>
                        <Menubar.MenubarContent>
                          {PAGES.map((p) => (
                            <Menubar.MenubarItem
                              key={p.id}
                              onClick={() => setPage(p.id)}
                            >
                              {p.label}
                            </Menubar.MenubarItem>
                          ))}
                        </Menubar.MenubarContent>
                      </Menubar.MenubarMenu>
                      <Menubar.MenubarMenu>
                        <Menubar.MenubarTrigger>Style</Menubar.MenubarTrigger>
                        <Menubar.MenubarContent>
                          {STYLES.map((s) => (
                            <Menubar.MenubarItem
                              key={s.id}
                              onClick={() => setStyle(s.id)}
                            >
                              {s.label}
                            </Menubar.MenubarItem>
                          ))}
                        </Menubar.MenubarContent>
                      </Menubar.MenubarMenu>
                    </Menubar.Menubar>
                  </div>

                  <div className="hidden xl:block">
                    <NavigationMenu.NavigationMenu>
                      <NavigationMenu.NavigationMenuList>
                        <NavigationMenu.NavigationMenuItem>
                          <NavigationMenu.NavigationMenuTrigger>
                            Quick Jump
                          </NavigationMenu.NavigationMenuTrigger>
                          <NavigationMenu.NavigationMenuContent>
                            <div className="grid w-48 gap-1">
                              <NavigationMenu.NavigationMenuLink
                                href="#overview"
                                onClick={(e) => {
                                  e.preventDefault()
                                  setPage("overview")
                                }}
                              >
                                Dashboard Overview
                              </NavigationMenu.NavigationMenuLink>
                              <NavigationMenu.NavigationMenuLink
                                href="#copilot"
                                onClick={(e) => {
                                  e.preventDefault()
                                  setPage("copilot")
                                }}
                              >
                                AI Copilot Components
                              </NavigationMenu.NavigationMenuLink>
                              <NavigationMenu.NavigationMenuLink
                                href="/components"
                                onClick={(e) => {
                                  e.preventDefault()
                                  onNavigate("/components")
                                }}
                              >
                                All 68 Components
                              </NavigationMenu.NavigationMenuLink>
                            </div>
                          </NavigationMenu.NavigationMenuContent>
                        </NavigationMenu.NavigationMenuItem>
                      </NavigationMenu.NavigationMenuList>
                    </NavigationMenu.NavigationMenu>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <Badge.Badge
                    variant="outline"
                    className="hidden sm:inline-flex"
                  >
                    {style} · {colorTheme} · {radiusSize}
                  </Badge.Badge>
                  <DropdownMenu.DropdownMenu>
                    <DropdownMenu.DropdownMenuTrigger
                      render={
                        <button
                          type="button"
                          className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <Avatar.Avatar className="size-8">
                            <Avatar.AvatarFallback>PC</Avatar.AvatarFallback>
                          </Avatar.Avatar>
                        </button>
                      }
                    />
                    <DropdownMenu.DropdownMenuContent align="end">
                      <DropdownMenu.DropdownMenuLabel>
                        PolyCN Workspace
                      </DropdownMenu.DropdownMenuLabel>
                      <DropdownMenu.DropdownMenuItem
                        onClick={() => setPage("forms")}
                      >
                        Settings
                      </DropdownMenu.DropdownMenuItem>
                      <DropdownMenu.DropdownMenuItem onClick={toggleDark}>
                        Toggle {isDark ? "Light" : "Dark"} Mode
                      </DropdownMenu.DropdownMenuItem>
                      <DropdownMenu.DropdownMenuSeparator />
                      <DropdownMenu.DropdownMenuItem
                        onClick={() => onNavigate("/components")}
                      >
                        Browse Components
                      </DropdownMenu.DropdownMenuItem>
                    </DropdownMenu.DropdownMenuContent>
                  </DropdownMenu.DropdownMenu>
                </div>
              </div>

              {/* Mobile Controls Bar (< lg) */}
              <div className="flex flex-wrap items-center gap-2 border-t border-border/50 px-4 py-2 lg:hidden">
                <select
                  value={page}
                  onChange={(e) => setPage(e.target.value as PageId)}
                  aria-label="Select workspace view"
                  className="h-8 rounded-md border border-border bg-card px-2.5 text-xs font-medium text-foreground outline-none"
                >
                  {PAGES.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </select>

                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value as StyleId)}
                  aria-label="Select design style"
                  className="h-8 rounded-md border border-border bg-card px-2.5 text-xs font-medium text-foreground outline-none"
                >
                  {STYLES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>

                <div className="flex items-center gap-1">
                  {PALETTES.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setColorTheme(p.id)}
                      title={p.label}
                      aria-label={`Use ${p.label} palette`}
                      className={`flex size-6 items-center justify-center rounded-full border ${
                        colorTheme === p.id
                          ? "border-foreground"
                          : "border-transparent"
                      }`}
                    >
                      <span className={`size-3 rounded-full ${p.swatch}`} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Zero-layout-shift left-to-right loading bar */}
              <div className="h-0.5 w-full overflow-hidden bg-transparent">
                {isSwitching && (
                  <div className="poly-loading-bar h-full w-1/3 rounded-full bg-primary" />
                )}
              </div>
            </div>

            {/* Page Body */}
            <main className="mx-auto w-full max-w-6xl flex-1 space-y-10 p-4 sm:p-6">
              {(page === "overview" || page === "all") && (
                <OverviewView kit={kit} styleName={style} />
              )}
              {(page === "projects" || page === "all") && (
                <ProjectsView kit={kit} />
              )}
              {(page === "copilot" || page === "all") && (
                <CopilotView kit={kit} styleName={style} />
              )}
              {(page === "forms" || page === "all") && <FormsView kit={kit} />}
              {(page === "overlays" || page === "all") && (
                <OverlaysView kit={kit} styleName={style} />
              )}
            </main>
          </div>
        </div>
      </Sidebar.SidebarProvider>

      {/* Active style Sonner Toaster */}
      <kit.Sonner.Toaster
        id={`website-${style}`}
        position="bottom-right"
        richColors
      />
    </div>
  )
}
