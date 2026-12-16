import { useEffect, useState } from "react"

import { SiteHeader } from "../components/SiteHeader"
import type { StyleId } from "../sections/types"
import { loadStyleKit, type StyleKit } from "../website/kits"
import { CtaSection } from "./CtaSection"
import { FeaturesSection } from "./FeaturesSection"
import { FooterSection } from "./FooterSection"
import { HeroSection } from "./HeroSection"
import { ShowcaseGrid } from "./ShowcaseGrid"
import { StatsStrip } from "./StatsStrip"
import { StepsSection } from "./StepsSection"
import { StyleDock, type ColorTheme, type RadiusSize } from "./StyleDock"

const CANVAS_BG: Record<StyleId, string> = {
  default: "bg-background",
  frosted:
    "bg-[radial-gradient(circle_at_15%_12%,rgba(168,85,247,0.08),transparent_42%),radial-gradient(circle_at_85%_20%,rgba(56,189,248,0.08),transparent_42%)] bg-background",
  crystal:
    "bg-[radial-gradient(circle_at_15%_14%,rgba(168,85,247,0.14),transparent_42%),radial-gradient(circle_at_85%_22%,rgba(14,165,233,0.13),transparent_42%),radial-gradient(circle_at_50%_85%,rgba(236,72,153,0.09),transparent_48%)] bg-background",
  brutal: "bg-background",
  vanguard: "bg-background",
}

export default function HomePage({
  onNavigate,
  isDark,
  onToggleDark,
}: {
  onNavigate: (path: string) => void
  isDark: boolean
  onToggleDark: () => void
}) {
  const [style, setStyle] = useState<StyleId>("default")
  const [colorTheme, setColorTheme] = useState<ColorTheme>("zinc")
  const [radiusSize, setRadiusSize] = useState<RadiusSize>("md")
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

  return (
    <div
      className={`min-h-screen w-full text-foreground transition-colors ${CANVAS_BG[style]}`}
    >
      <SiteHeader
        pathname="/"
        onNavigate={onNavigate}
        isDark={isDark}
        onToggleDark={onToggleDark}
        transparentTop
      />

      {/* 1. Style-Aware Hero with Flushed-Out Grid */}
      <HeroSection style={style} kit={kit} onNavigate={onNavigate} />

      {/* 2. Centered Style-Aware Stats Cards (top & bottom gradient fade) */}
      {kit && <StatsStrip kit={kit} />}

      {/* 3. Powerful Tools Feature Grid */}
      {kit && <FeaturesSection kit={kit} />}

      {/* 4. Three Steps to Any Aesthetic */}
      <StepsSection />

      {/* 5. Centered Non-Sticky Style / Color / Radius Controls + Component Showcase */}
      <div className="pt-4">
        <StyleDock
          style={style}
          onStyleChange={setStyle}
          colorTheme={colorTheme}
          onColorChange={setColorTheme}
          radiusSize={radiusSize}
          onRadiusChange={setRadiusSize}
          loading={isSwitching}
        />

        {kit ? (
          <ShowcaseGrid kit={kit} styleName={style} />
        ) : (
          <div className="py-24 text-center text-sm text-muted-foreground">
            Loading {style} showcase...
          </div>
        )}
      </div>

      {/* 6. Call to Action */}
      {kit && (
        <CtaSection kit={kit} style={style} onNavigate={onNavigate} />
      )}

      {/* 7. Full-Width Responsive Footer */}
      <FooterSection onNavigate={onNavigate} onSelectStyle={setStyle} />
    </div>
  )
}
