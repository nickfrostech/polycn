/** @format */

import { lazy, Suspense, useEffect, useState } from "react";
import { Palette } from "lucide-react";

import { SiteHeader } from "./components/SiteHeader";

import {
	ALL_COMPONENTS,
	SECTIONS,
	STYLES,
	type SectionId,
} from "./sections/types";

type ColorTheme = "zinc" | "violet" | "emerald" | "amber" | "rose";

const PALETTES: { id: ColorTheme; name: string; swatch: string }[] = [
	{ id: "zinc", name: "Zinc", swatch: "bg-neutral-800 dark:bg-neutral-200" },
	{ id: "violet", name: "Violet", swatch: "bg-purple-600" },
	{ id: "emerald", name: "Emerald", swatch: "bg-emerald-600" },
	{ id: "amber", name: "Amber", swatch: "bg-amber-500" },
	{ id: "rose", name: "Rose", swatch: "bg-rose-500" },
];

const SECTION_COMPONENTS: Record<
	SectionId,
	React.LazyExoticComponent<React.ComponentType<{ filterId?: string | null }>>
> = {
	essentials: lazy(() => import("./sections/essentials")),
	"forms-disclosure": lazy(() => import("./sections/forms-disclosure")),
	overlays: lazy(() => import("./sections/overlays")),
	"form-ergonomics": lazy(() => import("./sections/form-ergonomics")),
	"layout-data": lazy(() => import("./sections/layout-data")),
	"complex-widgets": lazy(() => import("./sections/complex-widgets")),
	charts: lazy(() => import("./sections/charts")),
	"ai-agentic": lazy(() => import("./sections/ai-agentic")),
};

function LoadingRows() {
	return (
		<tr>
			<td
				colSpan={STYLES.length + 1}
				className='p-8 text-center text-xs text-muted-foreground'
			>
				Loading components...
			</td>
		</tr>
	);
}

export default function App({
	onNavigate,
	isDark: controlledDark,
	onToggleDark,
}: {
	onNavigate?: (path: string) => void;
	isDark?: boolean;
	onToggleDark?: () => void;
} = {}) {
	const [localDark, setLocalDark] = useState(false);
	const isDark = controlledDark ?? localDark;
	const toggleDark = onToggleDark ?? (() => setLocalDark((d) => !d));
	const [colorTheme, setColorTheme] = useState<ColorTheme>("violet");
	const [activeSection, setActiveSection] = useState<SectionId | "all">(
		"essentials",
	);
	const [filter, setFilter] = useState<string>("all");
	const [brutalRadius, setBrutalRadius] = useState<"0px" | "6px">("0px");

	useEffect(() => {
		document.documentElement.classList.toggle("dark", isDark);
	}, [isDark]);

	useEffect(() => {
		document.documentElement.style.setProperty(
			"--poly-brutal-radius",
			brutalRadius,
		);
	}, [brutalRadius]);

	useEffect(() => {
		const root = document.documentElement;
		if (colorTheme === "zinc") {
			root.removeAttribute("data-theme");
		} else {
			root.setAttribute("data-theme", colorTheme);
		}
	}, [colorTheme]);

	const handleFilterChange = (value: string) => {
		setFilter(value);
		if (value !== "all") {
			const found = ALL_COMPONENTS.find((c) => c.id === value);
			if (found) {
				setActiveSection(found.sectionId);
			}
		}
	};

	const sectionsToRender: SectionId[] =
		filter !== "all"
			? [
					ALL_COMPONENTS.find((c) => c.id === filter)?.sectionId ??
						"essentials",
				]
			: activeSection === "all"
				? SECTIONS.map((s) => s.id)
				: [activeSection];

	return (
		<div className='min-h-screen bg-background pt-14 text-foreground transition-colors'>
			<SiteHeader
				pathname='/components'
				onNavigate={onNavigate ?? (() => {})}
				isDark={isDark}
				onToggleDark={toggleDark}
			/>

			{/* Compact Sticky Matrix Toolbar */}
			<div className='sticky top-14 z-30 border-b border-border bg-card/90 backdrop-blur-md px-5 py-3 flex flex-col gap-2.5'>
				<div className='mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3'>
					<div className='flex items-center gap-2'>
						<h1 className='text-sm font-bold tracking-tight'>
							Components Matrix
						</h1>
						<span className='text-[11px] font-mono px-2 py-0.5 rounded-md bg-muted text-muted-foreground border border-border'>
							{ALL_COMPONENTS.length} components × {STYLES.length} styles
						</span>
					</div>

					<div className='flex flex-wrap items-center gap-2.5'>
						{/* Component Filter Dropdown */}
						<div className='flex items-center gap-1.5'>
							<select
								value={filter}
								onChange={(e) => handleFilterChange(e.target.value)}
								aria-label='Filter component'
								className='h-8 rounded-lg border border-border bg-muted px-2.5 text-xs font-medium text-foreground outline-none focus:border-primary'
							>
								<option value='all'>
									All Components ({ALL_COMPONENTS.length})
								</option>
								{ALL_COMPONENTS.map((comp) => (
									<option key={comp.id} value={comp.id}>
										{comp.title}
									</option>
								))}
							</select>
							{filter !== "all" && (
								<button
									onClick={() => setFilter("all")}
									className='h-8 px-2.5 rounded-lg border border-border bg-card hover:bg-muted text-xs font-medium text-muted-foreground hover:text-foreground'
								>
									Reset
								</button>
							)}
						</div>

						{/* Palette Switcher */}
						<div className='flex items-center gap-1 px-2 py-1 rounded-lg bg-muted border border-border'>
							<Palette className='size-3.5 text-muted-foreground mr-0.5' />
							{PALETTES.map((p) => (
								<button
									key={p.id}
									onClick={() => setColorTheme(p.id)}
									title={p.name}
									className={`flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs transition-all ${
										colorTheme === p.id
											? "bg-card text-foreground font-semibold shadow-2xs"
											: "text-muted-foreground hover:text-foreground opacity-70 hover:opacity-100"
									}`}
								>
									<span
										className={`size-2.5 rounded-full ${p.swatch}`}
									/>
									<span className='hidden lg:inline'>{p.name}</span>
								</button>
							))}
						</div>

					</div>
				</div>

				{/* Section Tabs (Lazy-Loaded Chunks) */}
				<nav
					aria-label='Component sections'
					className='mx-auto flex w-full max-w-7xl flex-wrap items-center gap-1.5'
				>
					{SECTIONS.map((sec) => {
						const isActive = filter === "all" && activeSection === sec.id;
						return (
							<button
								key={sec.id}
								onClick={() => {
									setFilter("all");
									setActiveSection(sec.id);
								}}
								className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors border ${
									isActive
										? "bg-primary text-primary-foreground border-primary"
										: "bg-muted/60 text-muted-foreground border-transparent hover:text-foreground hover:bg-muted"
								}`}
							>
								{sec.label}{" "}
								<span className='opacity-70 font-mono text-[10px]'>
									({sec.components.length})
								</span>
							</button>
						);
					})}
					<button
						onClick={() => {
							setFilter("all");
							setActiveSection("all");
						}}
						className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors border ${
							filter === "all" && activeSection === "all"
								? "bg-primary text-primary-foreground border-primary"
								: "bg-muted/60 text-muted-foreground border-transparent hover:text-foreground hover:bg-muted"
						}`}
					>
						All{" "}
						<span className='opacity-70 font-mono text-[10px]'>
							({ALL_COMPONENTS.length})
						</span>
					</button>
				</nav>
			</div>

			{/* Main Components × Styles Matrix Table */}
			<main className='p-4 md:p-6'>
				<div className='overflow-x-auto rounded-2xl border border-border bg-card shadow-xs'>
					<table className='w-full border-collapse min-w-7xl'>
						<thead>
							<tr className='border-b border-border bg-muted/50'>
								<th className='w-40 p-4 text-left align-middle border-r border-border'>
									<span className='text-xs font-bold uppercase tracking-wider text-muted-foreground'>
										Component
									</span>
								</th>
								{STYLES.map((style) => {
									const Icon = style.icon;
									return (
										<th
											key={style.id}
											className='p-4 text-left align-top border-r last:border-r-0 border-border'
										>
											<div className='flex items-center justify-between gap-2'>
												<div className='flex items-center gap-2'>
													<Icon className='size-4 text-primary shrink-0' />
													<span className='text-sm font-bold text-foreground'>
														{style.label}
													</span>
													<span className='text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-background/80 text-muted-foreground border border-border'>
														{style.category}
													</span>
												</div>
												{style.id === "brutal" && (
													<button
														onClick={() =>
															setBrutalRadius((r) =>
																r === "0px" ? "6px" : "0px",
															)
														}
														title='Toggle --poly-brutal-radius'
														className='text-[10px] font-mono px-1.5 py-0.5 rounded border border-border bg-card hover:bg-muted text-muted-foreground'
													>
														radius: {brutalRadius}
													</button>
												)}
											</div>
											<p className='text-[11px] font-normal text-muted-foreground mt-0.5'>
												{style.tagline}
											</p>
										</th>
									);
								})}
							</tr>
						</thead>
						<tbody>
							<Suspense fallback={<LoadingRows />}>
								{sectionsToRender.map((secId) => {
									const SectionView = SECTION_COMPONENTS[secId];
									return (
										<SectionView
											key={secId}
											filterId={filter === "all" ? null : filter}
										/>
									);
								})}
							</Suspense>
						</tbody>
					</table>
				</div>
			</main>
		</div>
	);
}
