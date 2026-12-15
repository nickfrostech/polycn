/** @format */

import type {
	ComponentRecipe,
	ComponentSchema,
	SlotRecipe,
	VariantRecipe,
} from "../../../registry/types";

export interface ValidationResult<T extends ComponentRecipe = ComponentRecipe> {
	recipe: T;
	warnings: string[];
	errors: string[];
}

export function isSlotRecipe(recipe: ComponentRecipe): recipe is SlotRecipe {
	return "slots" in recipe;
}

export function isVariantRecipe(
	recipe: ComponentRecipe,
): recipe is VariantRecipe {
	return "variants" in recipe;
}

/**
 * Validates a design recipe against its canonical component schema.
 *
 * Policy 2.1 (Option B):
 * - Missing required slots -> hard error (cannot render structural JSX).
 * - Missing required variants -> attempts documented fallback in schema.variantFallbacks
 *   and records a build warning; if no fallback resolves, records a hard error.
 */
export function validateRecipe(
	schema: ComponentSchema,
	recipe: ComponentRecipe,
): ValidationResult {
	const warnings: string[] = [];
	const errors: string[] = [];

	if (schema.requiredSlots && schema.requiredSlots.length > 0) {
		if (!isSlotRecipe(recipe)) {
			errors.push(
				`[${recipe.style}/${schema.name}] Expected a SlotRecipe with slots [${schema.requiredSlots.join(", ")}].`,
			);
			return { recipe, warnings, errors };
		}

		for (const slot of schema.requiredSlots) {
			if (typeof recipe.slots[slot] !== "string") {
				errors.push(
					`[${recipe.style}/${schema.name}] Missing required slot "${slot}".`,
				);
			}
		}

		return { recipe, warnings, errors };
	}

	if (schema.requiredVariants) {
		if (!isVariantRecipe(recipe)) {
			errors.push(
				`[${recipe.style}/${schema.name}] Expected a VariantRecipe with variants.`,
			);
			return { recipe, warnings, errors };
		}

		// Clone variants so fallback fills never mutate source recipes
		const resolvedVariants: Record<string, Record<string, string>> = {};
		for (const [group, entries] of Object.entries(recipe.variants)) {
			resolvedVariants[group] = { ...entries };
		}

		for (const [group, requiredKeys] of Object.entries(
			schema.requiredVariants,
		)) {
			const groupEntries = (resolvedVariants[group] ??= {});
			const fallbacks = schema.variantFallbacks?.[group] ?? {};

			for (const key of requiredKeys) {
				if (typeof groupEntries[key] === "string") {
					continue;
				}

				// Try documented fallback chain
				let fallbackKey = fallbacks[key];
				const visited = new Set<string>([key]);
				while (fallbackKey && !visited.has(fallbackKey)) {
					visited.add(fallbackKey);
					if (typeof groupEntries[fallbackKey] === "string") {
						groupEntries[key] = groupEntries[fallbackKey];
						warnings.push(
							`[${recipe.style}/${schema.name}] Variant "${group}.${key}" not defined -> fell back to "${group}.${fallbackKey}".`,
						);
						break;
					}
					fallbackKey = fallbacks[fallbackKey];
				}

				if (typeof groupEntries[key] !== "string") {
					errors.push(
						`[${recipe.style}/${schema.name}] Missing required variant "${group}.${key}" and no valid fallback resolved.`,
					);
				}
			}
		}

		return {
			recipe: {
				...recipe,
				variants: resolvedVariants,
			},
			warnings,
			errors,
		};
	}

	return { recipe, warnings, errors };
}
