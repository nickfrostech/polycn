/** @format */

import { useEffect, useMemo, useRef, useState } from "react";
import {
	BookOpen,
	Component,
	Globe,
	Home,
	Menu,
	Moon,
	Search,
	Sun,
	X,
} from "lucide-react";

import { SECTIONS } from "../sections/types";
import { PolycnLogo } from "./PolycnLogo";

const NAV_LINKS = [
	{ label: "Docs", path: "/docs" },
	{ label: "Components", path: "/components" },
	{ label: "Examples", path: "/examples" },
];

const PAGE_ITEMS = [
	{
		title: "Home",
		subtitle: "Landing & live showcase",
		path: "/",
		icon: Home,
	},
	{
		title: "Introduction",
		subtitle: "Overview & 5 design styles",
		path: "/docs",
		icon: BookOpen,
	},
	{
		title: "Story",
		subtitle: "Why PolyCN & how it works",
		path: "/docs/story",
		icon: BookOpen,
	},
	{
		title: "Installation",
		subtitle: "Setup, init & add components",
		path: "/docs/installation",
		icon: BookOpen,
	},
	{
		title: "Theming",
		subtitle: "Styles, palettes, radius & CSS tokens",
		path: "/docs/theming",
		icon: BookOpen,
	},
	{
		title: "CLI",
		subtitle: "polycn init, add, switch & list",
		path: "/docs/cli",
		icon: BookOpen,
	},
	{
		title: "Contribute a Style",
		subtitle: "Scaffold, validate & PR community styles",
		path: "/docs/contributing",
		icon: BookOpen,
	},
	{
		title: "Esvigy Illustrations",
		subtitle: "Companion animated UI illustrations",
		path: "/docs/esvigy",
		icon: BookOpen,
	},
	{
		title: "Components",
		subtitle: "All 68 components A–Z",
		path: "/components",
		icon: Component,
	},
	{
		title: "Examples",
		subtitle: "Full multi-style SaaS workspace",
		path: "/examples",
		icon: Globe,
	},
];

const ALL_COMPONENTS = SECTIONS.flatMap((section) =>
	section.components.map((comp) => ({
		id: comp.id,
		title: comp.title,
		section: section.label,
	})),
).sort((a, b) => a.title.localeCompare(b.title));

function GitHubIcon({ className }: { className?: string }) {
	return (
		<svg
			viewBox='0 0 24 24'
			fill='currentColor'
			aria-hidden='true'
			className={className}
		>
			<path d='M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12' />
		</svg>
	);
}

export function SiteHeader({
	pathname,
	onNavigate,
	isDark,
	onToggleDark,
	transparentTop = false,
}: {
	pathname: string;
	onNavigate: (path: string) => void;
	isDark: boolean;
	onToggleDark: () => void;
	transparentTop?: boolean;
}) {
	const [scrolled, setScrolled] = useState(false);
	const [searchOpen, setSearchOpen] = useState(false);
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const [drawerFilter, setDrawerFilter] = useState("");
	const [query, setQuery] = useState("");
	const inputRef = useRef<HTMLInputElement>(null);

	useEffect(() => {
		if (!transparentTop) return;
		const onScroll = () => setScrolled(window.scrollY > 16);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, [transparentTop]);

	useEffect(() => {
		const onKeyDown = (e: KeyboardEvent) => {
			if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
				e.preventDefault();
				setSearchOpen((open) => !open);
			} else if (e.key === "Escape") {
				setSearchOpen(false);
				setMobileMenuOpen(false);
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, []);

	useEffect(() => {
		if (searchOpen) {
			requestAnimationFrame(() => inputRef.current?.focus());
		}
	}, [searchOpen]);

	const filteredPages = useMemo(() => {
		const q = query.trim().toLowerCase();
		if (!q) return PAGE_ITEMS;
		return PAGE_ITEMS.filter(
			(p) =>
				p.title.toLowerCase().includes(q) ||
				p.subtitle.toLowerCase().includes(q),
		);
	}, [query]);

	const filteredComponents = useMemo(() => {
		const q = query.trim().toLowerCase();
		if (!q) return ALL_COMPONENTS.slice(0, 12);
		return ALL_COMPONENTS.filter(
			(c) =>
				c.title.toLowerCase().includes(q) ||
				c.id.toLowerCase().includes(q) ||
				c.section.toLowerCase().includes(q),
		).slice(0, 20);
	}, [query]);

	const drawerComponents = useMemo(() => {
		const q = drawerFilter.trim().toLowerCase();
		if (!q) return ALL_COMPONENTS;
		return ALL_COMPONENTS.filter(
			(c) =>
				c.title.toLowerCase().includes(q) ||
				c.id.toLowerCase().includes(q) ||
				c.section.toLowerCase().includes(q),
		);
	}, [drawerFilter]);

	const openSearch = () => {
		setQuery("");
		setSearchOpen(true);
	};

	const go = (path: string) => {
		setSearchOpen(false);
		setMobileMenuOpen(false);
		onNavigate(path);
	};

	const cleanPath = pathname.replace(/\/+$/, "") || "/";
	const showSurface = !transparentTop || scrolled;

	return (
		<>
			<header
				className={`fixed inset-x-0 top-0 z-40 w-full transition-all duration-200 ${
					showSurface
						? "bg-background/85 shadow-2xs backdrop-blur-xl"
						: "bg-transparent"
				}`}
			>
				<div className='mx-auto flex h-14 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8'>
					{/* Left: Mobile Menu Button + Logo + Standard Nav */}
					<div className='flex items-center gap-3 md:gap-6'>
						<button
							type='button'
							onClick={() => setMobileMenuOpen(true)}
							aria-label='Open navigation menu'
							className='inline-flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:hidden'
						>
							<Menu className='size-4' />
						</button>

						<a
							href='/'
							onClick={(e) => {
								e.preventDefault();
								onNavigate("/");
							}}
							className='flex items-center gap-2.5 font-semibold tracking-tight text-foreground'
						>
							<PolycnLogo className='size-6 shrink-0 text-foreground' />
							<span className='text-sm font-semibold'>PolyCN</span>
						</a>

						<nav className='hidden md:flex items-center gap-1 text-sm font-medium'>
							{NAV_LINKS.map((item) => {
								const active =
									cleanPath === item.path ||
									cleanPath.startsWith(`${item.path}/`);
								return (
									<a
										key={item.path}
										href={item.path}
										onClick={(e) => {
											e.preventDefault();
											onNavigate(item.path);
										}}
										className={`rounded-md px-3 py-1.5 text-xs transition-colors ${
											active
												? "text-foreground font-semibold"
												: "text-muted-foreground hover:text-foreground"
										}`}
									>
										{item.label}
									</a>
								);
							})}
						</nav>
					</div>

					{/* Right: Search (⌘K) · GitHub · Dark/Light Toggle */}
					<div className='flex items-center gap-2'>
						<button
							type='button'
							onClick={openSearch}
							className='inline-flex h-8 items-center gap-2 rounded-lg border border-border/80 bg-card/70 px-2.5 text-xs text-muted-foreground backdrop-blur-md transition-colors hover:bg-muted hover:text-foreground sm:w-52 sm:justify-between'
							aria-label='Search documentation and components'
						>
							<span className='inline-flex items-center gap-2'>
								<Search className='size-3.5' />
								<span className='hidden sm:inline'>Search...</span>
							</span>
							<kbd className='hidden rounded border border-border bg-muted/70 px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground sm:inline-block'>
								⌘K
							</kbd>
						</button>

						<a
							href='https://github.com/nickfrostech/polycn'
							target='_blank'
							rel='noreferrer'
							aria-label='PolyCN on GitHub'
							className='inline-flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground'
						>
							<GitHubIcon className='size-4' />
						</a>

						<button
							type='button'
							onClick={onToggleDark}
							aria-label='Toggle color mode'
							className='inline-flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground'
						>
							{isDark ? (
								<Sun className='size-4' />
							) : (
								<Moon className='size-4' />
							)}
						</button>
					</div>
				</div>
			</header>

			{/* Unified Collapsible Mobile/Tablet Sidebar (< lg) */}
			{mobileMenuOpen && (
				<div
					className='fixed inset-0 z-50 flex lg:hidden'
					role='dialog'
					aria-modal='true'
					aria-label='Navigation sidebar'
				>
					<div
						className='fixed inset-0 bg-black/45 backdrop-blur-xs'
						onClick={() => setMobileMenuOpen(false)}
					/>
					<aside className='relative z-10 flex h-full w-72 max-w-[84vw] flex-col border-r border-border bg-background p-4 shadow-2xl'>
						<div className='flex items-center justify-between pb-4'>
							<button
								type='button'
								onClick={() => go("/")}
								className='flex items-center gap-2.5 font-semibold tracking-tight text-foreground'
							>
								<PolycnLogo className='size-6 shrink-0 text-foreground' />
								<span className='text-sm font-semibold'>PolyCN</span>
							</button>
							<button
								type='button'
								onClick={() => setMobileMenuOpen(false)}
								aria-label='Close navigation menu'
								className='inline-flex size-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground'
							>
								<X className='size-4' />
							</button>
						</div>

						<nav className='flex-1 overflow-y-auto border-t border-border/60 pt-4 pr-1'>
							{/* Main & Docs Sections */}
							<div className='space-y-0.5'>
								<p className='px-2.5 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground'>
									Navigation
								</p>
								{PAGE_ITEMS.map((item) => {
									const Icon = item.icon;
									const active = cleanPath === item.path;
									return (
										<button
											key={item.path}
											type='button'
											onClick={() => go(item.path)}
											className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors ${
												active
													? "bg-muted font-semibold text-foreground"
													: "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
											}`}
										>
											<Icon className='size-3.5 shrink-0' />
											<span>{item.title}</span>
										</button>
									);
								})}
							</div>

							{/* All 68 Components (A–Z) right inside the main sidebar */}
							<div className='mt-5 border-t border-border/60 pt-4'>
								<div className='mb-2 flex items-center justify-between px-2.5'>
									<button
										type='button'
										onClick={() => go("/components")}
										className='text-[11px] font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground'
									>
										Components
									</button>
									<span className='font-mono text-[10px] text-muted-foreground'>
										{ALL_COMPONENTS.length}
									</span>
								</div>

								<div className='relative mb-2.5 px-1'>
									<Search className='pointer-events-none absolute top-1/2 left-3.5 size-3.5 -translate-y-1/2 text-muted-foreground' />
									<input
										type='text'
										value={drawerFilter}
										onChange={(e) => setDrawerFilter(e.target.value)}
										placeholder='Filter components A–Z...'
										aria-label='Filter components in menu'
										className='h-8 w-full rounded-lg border border-border/80 bg-muted/40 pr-2.5 pl-8 text-xs text-foreground outline-none transition-colors focus:border-primary'
									/>
								</div>

								<div className='space-y-0.5'>
									{drawerComponents.map((comp) => {
										const compPath = `/components/${comp.id}`;
										const active = cleanPath === compPath;
										return (
											<button
												key={comp.id}
												type='button'
												onClick={() => go(compPath)}
												className={`flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-left text-xs transition-colors ${
													active
														? "bg-muted font-semibold text-foreground"
														: "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
												}`}
											>
												<span className='truncate'>{comp.title}</span>
											</button>
										);
									})}
									{drawerComponents.length === 0 && (
										<p className='px-2.5 py-3 text-xs text-muted-foreground'>
											No matches
										</p>
									)}
								</div>
							</div>
						</nav>

						<div className='mt-4 flex items-center justify-between border-t border-border/60 pt-3'>
							<a
								href='https://github.com/nickfrostech/polycn'
								target='_blank'
								rel='noreferrer'
								className='inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground'
							>
								<GitHubIcon className='size-4' />
								<span>GitHub</span>
							</a>
							<button
								type='button'
								onClick={onToggleDark}
								className='inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground'
							>
								{isDark ? (
									<>
										<Sun className='size-3.5' />
										<span>Light</span>
									</>
								) : (
									<>
										<Moon className='size-3.5' />
										<span>Dark</span>
									</>
								)}
							</button>
						</div>
					</aside>
				</div>
			)}

			{/* ⌘K Search Dialog */}
			{searchOpen && (
				<div
					className='fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-20 backdrop-blur-xs sm:pt-28'
					onClick={() => setSearchOpen(false)}
					role='dialog'
					aria-modal='true'
					aria-label='Search PolyCN'
				>
					<div
						className='w-full max-w-lg overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-2xl'
						onClick={(e) => e.stopPropagation()}
					>
						<div className='flex items-center gap-2.5 border-b border-border px-3.5 py-3'>
							<Search className='size-4 shrink-0 text-muted-foreground' />
							<input
								ref={inputRef}
								type='text'
								value={query}
								onChange={(e) => setQuery(e.target.value)}
								placeholder='Search components, docs, examples...'
								className='w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground'
							/>
							<button
								type='button'
								onClick={() => setSearchOpen(false)}
								aria-label='Close search'
								className='inline-flex size-6 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground'
							>
								<X className='size-3.5' />
							</button>
						</div>

						<div className='max-h-80 overflow-y-auto p-2'>
							{filteredPages.length > 0 && (
								<div className='mb-2'>
									<p className='px-2.5 py-1.5 text-[11px] font-medium text-muted-foreground'>
										Pages
									</p>
									<div className='space-y-0.5'>
										{filteredPages.map((page) => {
											const Icon = page.icon;
											return (
												<button
													key={page.path}
													type='button'
													onClick={() => go(page.path)}
													className='flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-sm transition-colors hover:bg-muted'
												>
													<span className='flex items-center gap-2.5'>
														<Icon className='size-4 text-muted-foreground' />
														<span className='font-medium text-foreground'>
															{page.title}
														</span>
													</span>
													<span className='text-xs text-muted-foreground'>
														{page.subtitle}
													</span>
												</button>
											);
										})}
									</div>
								</div>
							)}

							{filteredComponents.length > 0 && (
								<div>
									<p className='px-2.5 py-1.5 text-[11px] font-medium text-muted-foreground'>
										Components ({ALL_COMPONENTS.length})
									</p>
									<div className='space-y-0.5'>
										{filteredComponents.map((comp) => (
											<button
												key={comp.id}
												type='button'
												onClick={() => go(`/components/${comp.id}`)}
												className='flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-sm transition-colors hover:bg-muted'
											>
												<span className='flex items-center gap-2.5'>
													<Component className='size-3.5 text-muted-foreground' />
													<span className='text-foreground'>
														{comp.title}
													</span>
												</span>
												<span className='font-mono text-[11px] text-muted-foreground'>
													{comp.section}
												</span>
											</button>
										))}
									</div>
								</div>
							)}

							{filteredPages.length === 0 &&
								filteredComponents.length === 0 && (
									<p className='py-10 text-center text-sm text-muted-foreground'>
										No results for &ldquo;{query}&rdquo;
									</p>
								)}
						</div>
					</div>
				</div>
			)}
		</>
	);
}
