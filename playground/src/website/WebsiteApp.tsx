/** @format */

import { useEffect, useState } from "react";
import {
	Bell,
	Bot,
	FolderKanban,
	LayoutDashboard,
	Layers,
	PanelLeft,
	Plus,
	Search,
	Sliders,
	Sparkles,
	Users,
	X,
} from "lucide-react";

import { PolycnLogo } from "../components/PolycnLogo";
import { SiteHeader } from "../components/SiteHeader";
import { FooterSection } from "../home/FooterSection";
import type { ColorTheme, RadiusSize } from "../home/StyleDock";
import { STYLES, type StyleId } from "../sections/types";
import { loadStyleKit, type StyleKit } from "./kits";
import { CopilotView } from "./views/CopilotView";
import { FormsView } from "./views/FormsView";
import { OverlaysView } from "./views/OverlaysView";
import { OverviewView } from "./views/OverviewView";
import { ProjectsView } from "./views/ProjectsView";

type PageId = "overview" | "projects" | "copilot" | "forms" | "overlays";

const PALETTES: { id: ColorTheme; label: string; swatch: string }[] = [
	{ id: "zinc", label: "Zinc", swatch: "bg-neutral-800 dark:bg-neutral-200" },
	{ id: "violet", label: "Violet", swatch: "bg-purple-600" },
	{ id: "emerald", label: "Emerald", swatch: "bg-emerald-600" },
	{ id: "amber", label: "Amber", swatch: "bg-amber-500" },
	{ id: "rose", label: "Rose", swatch: "bg-rose-500" },
];

const RADII: { id: RadiusSize; label: string; title: string }[] = [
	{ id: "sm", label: "S", title: "Small radius" },
	{ id: "md", label: "M", title: "Medium radius" },
	{ id: "lg", label: "L", title: "Large radius" },
];

const FRAME_BG: Record<StyleId, string> = {
	default: "bg-background",
	frosted:
		"bg-[radial-gradient(circle_at_12%_12%,rgba(168,85,247,0.16),transparent_44%),radial-gradient(circle_at_88%_18%,rgba(56,189,248,0.16),transparent_44%),radial-gradient(circle_at_50%_92%,rgba(236,72,153,0.10),transparent_48%)] bg-neutral-100/70 dark:bg-neutral-950",
	crystal:
		"bg-[radial-gradient(circle_at_12%_12%,rgba(168,85,247,0.30),transparent_44%),radial-gradient(circle_at_88%_20%,rgba(14,165,233,0.28),transparent_44%),radial-gradient(circle_at_50%_92%,rgba(236,72,153,0.22),transparent_48%)] bg-indigo-100/60 dark:bg-slate-950",
	brutal: "bg-background",
	vanguard: "bg-neutral-100/60 dark:bg-neutral-950",
};

const PAGES: {
	id: PageId;
	label: string;
	badge?: string;
	icon: typeof LayoutDashboard;
}[] = [
	{ id: "overview", label: "Overview", icon: LayoutDashboard },
	{ id: "projects", label: "Projects", badge: "6", icon: FolderKanban },
	{ id: "copilot", label: "AI Copilot", badge: "New", icon: Bot },
	{ id: "forms", label: "Settings", icon: Sliders },
	{ id: "overlays", label: "Overlays", icon: Layers },
];

const TEAMS: {
	id: string;
	name: string;
	members: number;
	dot: string;
	targetPage: PageId;
}[] = [
	{
		id: "design-system",
		name: "Design System",
		members: 8,
		dot: "bg-primary",
		targetPage: "overview",
	},
	{
		id: "core-platform",
		name: "Core Platform",
		members: 12,
		dot: "bg-emerald-500",
		targetPage: "projects",
	},
	{
		id: "ai-workflows",
		name: "AI Workflows",
		members: 5,
		dot: "bg-sky-500",
		targetPage: "copilot",
	},
];

export default function WebsiteApp({
	onNavigate,
	isDark: controlledDark,
	onToggleDark,
}: {
	onNavigate: (path: string) => void;
	isDark?: boolean;
	onToggleDark?: () => void;
}) {
	const [style, setStyle] = useState<StyleId>("default");
	const [colorTheme, setColorTheme] = useState<ColorTheme>("zinc");
	const [radiusSize, setRadiusSize] = useState<RadiusSize>("md");
	const [localDark, setLocalDark] = useState(false);
	const isDark = controlledDark ?? localDark;
	const toggleDark = () => {
		if (onToggleDark) {
			onToggleDark();
		} else {
			setLocalDark((d) => !d);
		}
	};
	const [page, setPage] = useState<PageId>("overview");
	const [activeTeam, setActiveTeam] = useState<string>("design-system");
	const [sidebarOpen, setSidebarOpen] = useState(false);
	const [loadedState, setLoadedState] = useState<{
		style: StyleId;
		kit: StyleKit;
	} | null>(null);

	useEffect(() => {
		let active = true;
		loadStyleKit(style).then((loaded) => {
			if (active) {
				setLoadedState({ style, kit: loaded });
			}
		});
		return () => {
			active = false;
		};
	}, [style]);

	useEffect(() => {
		document.documentElement.classList.toggle("dark", isDark);
	}, [isDark]);

	useEffect(() => {
		document.documentElement.style.removeProperty("--poly-brutal-radius");
		document.documentElement.setAttribute("data-radius", radiusSize);
	}, [radiusSize]);

	useEffect(() => {
		const root = document.documentElement;
		if (colorTheme === "zinc") {
			root.removeAttribute("data-theme");
		} else {
			root.setAttribute("data-theme", colorTheme);
		}
	}, [colorTheme]);

	useEffect(() => {
		if (!sidebarOpen) return;
		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") setSidebarOpen(false);
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [sidebarOpen]);

	const kit = loadedState?.kit ?? null;
	const isSwitching = loadedState !== null && loadedState.style !== style;
	const activePageMeta = PAGES.find((p) => p.id === page) ?? PAGES[0];
	const activeTeamMeta = TEAMS.find((t) => t.id === activeTeam) ?? TEAMS[0];

	const selectPage = (next: PageId) => {
		setPage(next);
		setSidebarOpen(false);
	};

	const selectTeam = (team: (typeof TEAMS)[number]) => {
		setActiveTeam(team.id);
		setPage(team.targetPage);
		setSidebarOpen(false);
	};

	return (
		<div className='min-h-screen w-full bg-background pt-14 text-foreground'>
			<SiteHeader
				pathname='/examples'
				onNavigate={onNavigate}
				isDark={isDark}
				onToggleDark={toggleDark}
			/>

			{/* Clean Page Header + Centered Style / Color / Radius Bar */}
			<section className='mx-auto w-full max-w-5xl px-4 pt-10 pb-6 text-center sm:px-6'>
				<h1 className='text-3xl font-semibold tracking-tight text-foreground sm:text-4xl'>
					Interactive{" "}
					<span className='font-editorial italic font-normal text-primary'>
						Examples
					</span>
				</h1>
				<p className='mx-auto mt-2.5 max-w-2xl text-sm text-muted-foreground sm:text-base'>
					A complete multi-view SaaS workspace powered by PolyCN. Switch
					styles, palettes, or radius below and watch the entire
					application transform in place.
				</p>

				{/* Centered Style / Color / Radius Switcher (matches / and /components) */}
				<div className='mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3'>
					<div className='flex flex-wrap items-center justify-center gap-5'>
						{STYLES.map((s) => {
							const active = style === s.id;
							return (
								<button
									key={s.id}
									type='button'
									onClick={() => setStyle(s.id)}
									className={`relative pb-2 text-sm font-medium transition-colors ${
										active
											? "text-primary"
											: "text-muted-foreground hover:text-foreground"
									}`}
								>
									{s.label}
									{active && (
										<span className='absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-primary' />
									)}
								</button>
							);
						})}
					</div>

					<span className='hidden h-4 w-px bg-border sm:inline-block' />

					<div className='flex items-center gap-1.5 pb-1'>
						{PALETTES.map((p) => (
							<button
								key={p.id}
								type='button'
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

					<span className='hidden h-4 w-px bg-border sm:inline-block' />

					<div
						className='flex items-center gap-1 pb-1'
						role='group'
						aria-label='Border radius'
					>
						<span className='mr-1 text-xs text-muted-foreground'>
							Radius
						</span>
						{RADII.map((r) => {
							const active = radiusSize === r.id;
							return (
								<button
									key={r.id}
									type='button'
									onClick={() => setRadiusSize(r.id)}
									title={r.title}
									aria-label={r.title}
									className={`flex size-6 items-center justify-center rounded-full text-xs font-medium transition-colors ${
										active
											? "bg-foreground text-background"
											: "text-muted-foreground hover:bg-muted hover:text-foreground"
									}`}
								>
									{r.label}
								</button>
							);
						})}
					</div>
				</div>

				{/* Zero-layout-shift loading bar */}
				<div className='mx-auto mt-2 h-0.5 w-full max-w-md overflow-hidden rounded-full bg-transparent'>
					{isSwitching && (
						<div className='poly-loading-bar h-full w-1/3 rounded-full bg-primary' />
					)}
				</div>
			</section>

			{/* Polished Elevated SaaS App Frame with Colorful Glow Elevation */}
			<section className='mx-auto w-full max-w-360 px-4 pb-20 sm:px-6 lg:px-8'>
				<div className='relative'>
					{!kit ? (
						<div className='flex min-h-155 items-center justify-center rounded-2xl border border-border/80 bg-card/60 text-sm text-muted-foreground shadow-[0_24px_80px_-12px_rgba(124,58,237,0.28),0_12px_40px_-10px_rgba(14,165,233,0.22),0_0_0_1px_rgba(124,58,237,0.12)] dark:shadow-[0_24px_90px_-10px_rgba(139,92,246,0.42),0_12px_48px_-8px_rgba(34,211,238,0.28),0_0_0_1px_rgba(167,139,250,0.22)]'>
							Loading {style} workspace...
						</div>
					) : (
						<kit.Sidebar.SidebarProvider>
							<div
								className={`relative flex min-h-180 w-full overflow-hidden rounded-2xl border border-border/80 shadow-[0_24px_80px_-12px_rgba(124,58,237,0.28),0_12px_40px_-10px_rgba(14,165,233,0.22),0_0_0_1px_rgba(124,58,237,0.12)] dark:shadow-[0_24px_90px_-10px_rgba(139,92,246,0.42),0_12px_48px_-8px_rgba(34,211,238,0.28),0_0_0_1px_rgba(167,139,250,0.22)] transition-colors ${FRAME_BG[style]}`}
							>
								{/* Contained Mobile App Sidebar Drawer (< lg — stays inside the example container) */}
								{sidebarOpen && (
									<div
										className='absolute inset-0 z-30 flex lg:hidden'
										role='dialog'
										aria-modal='true'
										aria-label='Workspace navigation'
									>
										<div
											className='absolute inset-0 bg-black/40 backdrop-blur-xs'
											onClick={() => setSidebarOpen(false)}
										/>
										<div className='relative z-10 flex h-full w-64 max-w-[85%] flex-col overflow-x-hidden border-r border-border bg-background shadow-2xl'>
											<div className='flex items-center justify-between border-b border-border/60 px-3.5 py-3'>
												<div className='flex min-w-0 items-center gap-2'>
													<PolycnLogo className='size-5 shrink-0 text-foreground' />
													<span className='truncate text-xs font-semibold'>
														PolyCN Cloud
													</span>
												</div>
												<button
													type='button'
													onClick={() => setSidebarOpen(false)}
													aria-label='Close workspace navigation'
													className='inline-flex size-7 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground'
												>
													<X className='size-4' />
												</button>
											</div>
											<kit.Sidebar.Sidebar
												collapsible='none'
												className='w-full flex-1 overflow-x-hidden overflow-y-auto border-0'
											>
												<kit.Sidebar.SidebarContent className='overflow-x-hidden'>
													<kit.Sidebar.SidebarGroup>
														<kit.Sidebar.SidebarGroupLabel>
															Workspace
														</kit.Sidebar.SidebarGroupLabel>
														<kit.Sidebar.SidebarGroupContent>
															<kit.Sidebar.SidebarMenu>
																{PAGES.map((p) => {
																	const Icon = p.icon;
																	return (
																		<kit.Sidebar.SidebarMenuItem
																			key={p.id}
																		>
																			<kit.Sidebar.SidebarMenuButton
																				isActive={
																					page === p.id
																				}
																				onClick={() =>
																					selectPage(p.id)
																				}
																				className='pr-10'
																			>
																				<Icon className='shrink-0' />
																				<span className='min-w-0 truncate'>
																					{p.label}
																				</span>
																				{p.badge && (
																					<kit.Sidebar.SidebarMenuBadge className='shrink-0'>
																						{p.badge}
																					</kit.Sidebar.SidebarMenuBadge>
																				)}
																			</kit.Sidebar.SidebarMenuButton>
																		</kit.Sidebar.SidebarMenuItem>
																	);
																})}
															</kit.Sidebar.SidebarMenu>
														</kit.Sidebar.SidebarGroupContent>
													</kit.Sidebar.SidebarGroup>

													<kit.Sidebar.SidebarSeparator />

													<kit.Sidebar.SidebarGroup>
														<kit.Sidebar.SidebarGroupLabel>
															Teams
														</kit.Sidebar.SidebarGroupLabel>
														<kit.Sidebar.SidebarGroupContent>
															<kit.Sidebar.SidebarMenu>
																{TEAMS.map((t) => (
																	<kit.Sidebar.SidebarMenuItem
																		key={t.id}
																	>
																		<kit.Sidebar.SidebarMenuButton
																			isActive={
																				activeTeam === t.id
																			}
																			onClick={() =>
																				selectTeam(t)
																			}
																			className='pr-10'
																		>
																			<span
																				className={`size-2 shrink-0 rounded-full ${t.dot}`}
																			/>
																			<span className='min-w-0 truncate'>
																				{t.name}
																			</span>
																			<kit.Sidebar.SidebarMenuBadge className='shrink-0'>
																				{t.members}
																			</kit.Sidebar.SidebarMenuBadge>
																		</kit.Sidebar.SidebarMenuButton>
																	</kit.Sidebar.SidebarMenuItem>
																))}
															</kit.Sidebar.SidebarMenu>
														</kit.Sidebar.SidebarGroupContent>
													</kit.Sidebar.SidebarGroup>
												</kit.Sidebar.SidebarContent>
											</kit.Sidebar.Sidebar>
										</div>
									</div>
								)}

								{/* Clean, Real-World SaaS Sidebar (desktop) */}
								<kit.Sidebar.Sidebar
									collapsible='none'
									className='hidden w-64 shrink-0 overflow-x-hidden border-r border-border/70 lg:flex'
								>
									<kit.Sidebar.SidebarHeader className='overflow-x-hidden p-3.5'>
										<div className='flex min-w-0 items-center justify-between gap-2'>
											<div className='flex min-w-0 items-center gap-2.5'>
												<div className='flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary'>
													<PolycnLogo className='size-4.5' />
												</div>
												<div className='min-w-0'>
													<div className='truncate text-xs font-semibold leading-none text-foreground'>
														PolyCN Cloud
													</div>
													<div className='mt-1 truncate text-[11px] text-muted-foreground'>
														Pro Workspace
													</div>
												</div>
											</div>
											<kit.Badge.Badge
												variant='secondary'
												className='shrink-0 text-[10px]'
											>
												v2.4
											</kit.Badge.Badge>
										</div>

										{/* Quick Workspace Search Input */}
										<button
											type='button'
											onClick={() => selectPage("copilot")}
											className='mt-3 flex h-8 w-full items-center justify-between rounded-md border border-border/70 bg-background/60 px-2.5 text-xs text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground'
										>
											<span className='inline-flex min-w-0 items-center gap-2'>
												<Search className='size-3.5 shrink-0' />
												<span className='truncate'>
													Quick find...
												</span>
											</span>
											<span className='shrink-0 font-mono text-[10px]'>
												⌘K
											</span>
										</button>
									</kit.Sidebar.SidebarHeader>

									<kit.Sidebar.SidebarSeparator />

									<kit.Sidebar.SidebarContent className='overflow-x-hidden'>
										<kit.Sidebar.SidebarGroup>
											<kit.Sidebar.SidebarGroupLabel>
												Workspace
											</kit.Sidebar.SidebarGroupLabel>
											<kit.Sidebar.SidebarGroupContent>
												<kit.Sidebar.SidebarMenu>
													{PAGES.map((p) => {
														const Icon = p.icon;
														return (
															<kit.Sidebar.SidebarMenuItem
																key={p.id}
															>
																<kit.Sidebar.SidebarMenuButton
																	isActive={page === p.id}
																	onClick={() =>
																		selectPage(p.id)
																	}
																	className='pr-10'
																>
																	<Icon className='shrink-0' />
																	<span className='min-w-0 truncate'>
																		{p.label}
																	</span>
																	{p.badge && (
																		<kit.Sidebar.SidebarMenuBadge className='shrink-0'>
																			{p.badge}
																		</kit.Sidebar.SidebarMenuBadge>
																	)}
																</kit.Sidebar.SidebarMenuButton>
															</kit.Sidebar.SidebarMenuItem>
														);
													})}
												</kit.Sidebar.SidebarMenu>
											</kit.Sidebar.SidebarGroupContent>
										</kit.Sidebar.SidebarGroup>

										<kit.Sidebar.SidebarSeparator />

										<kit.Sidebar.SidebarGroup>
											<kit.Sidebar.SidebarGroupLabel>
												<Users className='mr-1.5 size-3.5 shrink-0' />
												Teams
											</kit.Sidebar.SidebarGroupLabel>
											<kit.Sidebar.SidebarGroupContent>
												<kit.Sidebar.SidebarMenu>
													{TEAMS.map((t) => (
														<kit.Sidebar.SidebarMenuItem
															key={t.id}
														>
															<kit.Sidebar.SidebarMenuButton
																isActive={activeTeam === t.id}
																onClick={() => selectTeam(t)}
																className='pr-10'
															>
																<span
																	className={`size-2 shrink-0 rounded-full ${t.dot}`}
																/>
																<span className='min-w-0 truncate'>
																	{t.name}
																</span>
																<kit.Sidebar.SidebarMenuBadge className='shrink-0'>
																	{t.members}
																</kit.Sidebar.SidebarMenuBadge>
															</kit.Sidebar.SidebarMenuButton>
														</kit.Sidebar.SidebarMenuItem>
													))}
												</kit.Sidebar.SidebarMenu>
											</kit.Sidebar.SidebarGroupContent>
										</kit.Sidebar.SidebarGroup>
									</kit.Sidebar.SidebarContent>

									<kit.Sidebar.SidebarSeparator />

									{/* Realistic Account Footer */}
									<kit.Sidebar.SidebarFooter className='overflow-x-hidden p-3'>
										<div className='flex min-w-0 items-center gap-2.5 rounded-lg p-1.5 transition-colors hover:bg-muted/60'>
											<kit.Avatar.Avatar className='size-8 shrink-0'>
												<kit.Avatar.AvatarFallback>
													NF
												</kit.Avatar.AvatarFallback>
											</kit.Avatar.Avatar>
											<div className='min-w-0 flex-1'>
												<div className='truncate text-xs font-medium text-foreground'>
													Nick Frost
												</div>
												<div className='truncate text-[11px] text-muted-foreground'>
													nickfrost.tech
												</div>
											</div>
										</div>
									</kit.Sidebar.SidebarFooter>
								</kit.Sidebar.Sidebar>

								{/* Main App Content Column */}
								<div className='flex min-w-0 flex-1 flex-col'>
									{/* Clean App Top Bar */}
									<div className='flex flex-wrap items-center justify-between gap-3 border-b border-border/60 bg-background/70 px-4 py-3 backdrop-blur-md sm:px-6'>
										<div className='flex items-center gap-3'>
											<button
												type='button'
												onClick={() => setSidebarOpen(true)}
												aria-label='Open workspace sidebar'
												className='inline-flex size-8 items-center justify-center rounded-md border border-border/80 bg-card text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:hidden'
											>
												<PanelLeft className='size-4' />
											</button>

											<kit.Breadcrumb.Breadcrumb>
												<kit.Breadcrumb.BreadcrumbList>
													<kit.Breadcrumb.BreadcrumbItem>
														<kit.Breadcrumb.BreadcrumbLink
															href='#overview'
															onClick={(e) => {
																e.preventDefault();
																selectPage("overview");
															}}
														>
															{activeTeamMeta.name}
														</kit.Breadcrumb.BreadcrumbLink>
													</kit.Breadcrumb.BreadcrumbItem>
													<kit.Breadcrumb.BreadcrumbSeparator />
													<kit.Breadcrumb.BreadcrumbItem>
														<kit.Breadcrumb.BreadcrumbPage>
															{activePageMeta.label}
														</kit.Breadcrumb.BreadcrumbPage>
													</kit.Breadcrumb.BreadcrumbItem>
												</kit.Breadcrumb.BreadcrumbList>
											</kit.Breadcrumb.Breadcrumb>
										</div>

										<div className='flex items-center gap-2'>
											<kit.Button.Button
												variant='outline'
												size='sm'
												onClick={() => selectPage("copilot")}
												className='hidden sm:inline-flex'
											>
												<Sparkles className='size-3.5' />
												<span>Ask AI</span>
											</kit.Button.Button>

											<kit.Button.Button
												size='sm'
												onClick={() => selectPage("projects")}
											>
												<Plus className='size-3.5' />
												<span className='hidden sm:inline'>
													New Project
												</span>
											</kit.Button.Button>

											<kit.Button.Button
												variant='ghost'
												size='icon-sm'
												aria-label='Notifications'
												onClick={() => selectPage("overlays")}
												className='relative'
											>
												<Bell className='size-4' />
												<span className='absolute top-1.5 right-1.5 size-1.5 rounded-full bg-primary' />
											</kit.Button.Button>

											<kit.DropdownMenu.DropdownMenu>
												<kit.DropdownMenu.DropdownMenuTrigger
													render={
														<button
															type='button'
															className='rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring'
														>
															<kit.Avatar.Avatar className='size-8'>
																<kit.Avatar.AvatarFallback>
																	NF
																</kit.Avatar.AvatarFallback>
															</kit.Avatar.Avatar>
														</button>
													}
												/>
												<kit.DropdownMenu.DropdownMenuContent align='end'>
													<kit.DropdownMenu.DropdownMenuLabel>
														Nick Frost
													</kit.DropdownMenu.DropdownMenuLabel>
													<kit.DropdownMenu.DropdownMenuItem
														onClick={() => selectPage("forms")}
													>
														Workspace Settings
													</kit.DropdownMenu.DropdownMenuItem>
													<kit.DropdownMenu.DropdownMenuItem
														onClick={toggleDark}
													>
														Switch to {isDark ? "Light" : "Dark"}{" "}
														Mode
													</kit.DropdownMenu.DropdownMenuItem>
													<kit.DropdownMenu.DropdownMenuSeparator />
													<kit.DropdownMenu.DropdownMenuItem
														onClick={() =>
															onNavigate("/components")
														}
													>
														Browse Components
													</kit.DropdownMenu.DropdownMenuItem>
												</kit.DropdownMenu.DropdownMenuContent>
											</kit.DropdownMenu.DropdownMenu>
										</div>
									</div>

									{/* Active SaaS View */}
									<main className='flex-1 space-y-8 p-4 sm:p-6 lg:p-8'>
										{page === "overview" && (
											<OverviewView kit={kit} styleName={style} />
										)}
										{page === "projects" && (
											<ProjectsView kit={kit} />
										)}
										{page === "copilot" && (
											<CopilotView kit={kit} styleName={style} />
										)}
										{page === "forms" && <FormsView kit={kit} />}
										{page === "overlays" && (
											<OverlaysView kit={kit} styleName={style} />
										)}
									</main>
								</div>
							</div>

							<kit.Sonner.Toaster
								id={`website-${style}`}
								position='bottom-right'
								richColors
							/>
						</kit.Sidebar.SidebarProvider>
					)}
				</div>
			</section>

			<FooterSection onNavigate={onNavigate} onSelectStyle={setStyle} />
		</div>
	);
}
