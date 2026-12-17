import type { StyleId } from "../../sections/types"
import type { kit as DefaultKit } from "./default"

export type StyleKit = typeof DefaultKit

const cache = new Map<StyleId, StyleKit>()

export async function loadStyleKit(style: StyleId): Promise<StyleKit> {
  const cached = cache.get(style)
  if (cached) return cached

  let mod: { kit: StyleKit }
  switch (style) {
    case "frosted":
      mod = (await import("./frosted")) as unknown as { kit: StyleKit }
      break
    case "crystal":
      mod = (await import("./crystal")) as unknown as { kit: StyleKit }
      break
    case "brutal":
      mod = (await import("./brutal")) as unknown as { kit: StyleKit }
      break
    case "vanguard":
      mod = (await import("./vanguard")) as unknown as { kit: StyleKit }
      break
    case "default":
    default:
      mod = (await import("./default")) as unknown as { kit: StyleKit }
      break
  }

  cache.set(style, mod.kit)
  return mod.kit
}
