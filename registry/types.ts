/** @format */

export const DESIGN_CATEGORIES = [
	"minimal",
	"glass",
	"brutalist",
	"gaming",
	"retro",
	"editorial",
	"organic",
	"neon",
	"custom",
] as const;

export type DesignCategory = (typeof DESIGN_CATEGORIES)[number];

export const DESIGN_STYLES = [
	"default",
	"frosted",
	"crystal",
	"brutal",
	"vanguard",
] as const;

export type DesignStyle = (typeof DESIGN_STYLES)[number];

export type StyleTier = "core" | "community";

export interface DesignTokens {
	style: DesignStyle;
	label: string;
	category: DesignCategory;
	description: string;
	/** "core" for built-in PolyCN styles, "community" for open-source contributor styles */
	tier?: StyleTier;
	/** Author display name or GitHub handle (e.g. "@username") */
	author?: string;
	/** Author GitHub or portfolio URL */
	authorUrl?: string;
	/** Optional npm dependencies required across this entire design style */
	dependencies?: string[];
	cssVars?: {
		theme?: Record<string, string>;
		light?: Record<string, string>;
		dark?: Record<string, string>;
	};
	css?: Record<string, Record<string, string>>;
}

export interface ComponentSchema {
	name: string;
	title: string;
	description: string;
	targetPath: string;
	dependencies: string[];
	devDependencies?: string[];
	registryDependencies?: string[];
	/** Required cva variant groups and their canonical keys */
	requiredVariants?: Record<string, readonly string[]>;
	/** Optional fallback mapping when a style cannot express a variant natively (Policy 2.1 Option B) */
	variantFallbacks?: Record<string, Record<string, string>>;
	/** Required named slots for compound components (e.g., Card) */
	requiredSlots?: readonly string[];
}

export interface VariantRecipe {
	component: string;
	style: DesignStyle;
	base: string;
	variants: Record<string, Record<string, string>>;
	defaultVariants: Record<string, string>;
	/** Optional style-specific npm dependencies (e.g. @esvigy/react) */
	dependencies?: string[];
	/** Optional style-specific CSS variables injected into globals.css */
	cssVars?: DesignTokens["cssVars"];
	/** Optional style-specific CSS rules/keyframes injected into globals.css */
	css?: DesignTokens["css"];
}

export interface SlotRecipe {
	component: string;
	style: DesignStyle;
	slots: Record<string, string>;
	/** Optional style-specific npm dependencies (e.g. @esvigy/react) */
	dependencies?: string[];
	cssVars?: DesignTokens["cssVars"];
	css?: DesignTokens["css"];
}

export type ComponentRecipe = VariantRecipe | SlotRecipe;

export interface RegistryItemFile {
	path: string;
	content: string;
	type: "registry:ui";
}

export interface ShadcnRegistryItem {
	$schema: "https://ui.shadcn.com/schema/registry-item.json";
	name: string;
	type: "registry:ui";
	title: string;
	description: string;
	dependencies: string[];
	devDependencies?: string[];
	registryDependencies?: string[];
	files: RegistryItemFile[];
	cssVars?: DesignTokens["cssVars"];
	css?: DesignTokens["css"];
}
