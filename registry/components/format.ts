/**
 * Formatting helpers for build-time template rendering.
 * Keeps generated TSX files clean, readable, and idiomatic.
 */

export function quoteString(value: string): string {
  return JSON.stringify(value)
}

export function formatRecordEntries(
  record: Record<string, string>,
  indent = "        "
): string {
  return Object.entries(record)
    .map(([key, val]) => {
      const safeKey = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(key) ? key : JSON.stringify(key)
      return `${indent}${safeKey}: ${quoteString(val)},`
    })
    .join("\n")
}

export function formatVariantsObject(
  variants: Record<string, Record<string, string>>
): string {
  return Object.entries(variants)
    .map(([group, entries]) => {
      return `      ${group}: {\n${formatRecordEntries(entries, "        ")}\n      },`
    })
    .join("\n")
}

export function formatDefaultVariants(defaults: Record<string, string>): string {
  return Object.entries(defaults)
    .map(([key, val]) => `      ${key}: ${quoteString(val)},`)
    .join("\n")
}

