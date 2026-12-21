import { lazy, StrictMode, Suspense, useEffect, useState } from "react"
import { createRoot } from "react-dom/client"

import "./index.css"
import HomePage from "./home/HomePage"

const DocsPage = lazy(() => import("./docs/DocsPage"))
const ComponentsPage = lazy(() => import("./components-page/ComponentsPage"))
const WebsiteApp = lazy(() => import("./website/WebsiteApp"))
const StudioPage = import.meta.env.DEV
  ? lazy(() => import("./studio/StudioPage"))
  : null

function PageLoader({ label }: { label: string }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background text-sm text-muted-foreground">
      Loading {label}...
    </div>
  )
}

function Router() {
  const [pathname, setPathname] = useState(() => window.location.pathname)
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname)
    window.addEventListener("popstate", onPopState)
    return () => window.removeEventListener("popstate", onPopState)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark)
  }, [isDark])

  useEffect(() => {
    const clean = pathname.replace(/\/+$/, "") || "/"
    const titles: Record<string, string> = {
      "/": "PolyCN — Ship Any Aesthetic With Your AI",
      "/docs": "Introduction — PolyCN Docs",
      "/docs/story": "Story — PolyCN Docs",
      "/docs/installation": "Installation — PolyCN Docs",
      "/docs/theming": "Theming — PolyCN Docs",
      "/docs/cli": "CLI Reference — PolyCN Docs",
      "/docs/contributing": "Contribute a Style — PolyCN Docs",
      "/docs/esvigy": "Esvigy Illustrations — PolyCN Docs",
      "/components": "Components (68) — PolyCN",
      "/examples": "Examples — PolyCN",
    }
    if (titles[clean]) {
      document.title = titles[clean]
    } else if (clean.startsWith("/components/")) {
      const slug = decodeURIComponent(clean.slice("/components/".length))
      const label = slug
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ")
      document.title = `${label} — PolyCN Components`
    } else if (clean.startsWith("/studio")) {
      document.title = "Style Studio — PolyCN Dev"
    } else {
      document.title = "PolyCN — Ship Any Aesthetic With Your AI"
    }
  }, [pathname])

  const navigate = (to: string) => {
    if (to === window.location.pathname) return
    window.history.pushState({}, "", to)
    setPathname(to)
    window.scrollTo({ top: 0 })
  }

  const toggleDark = () => setIsDark((d) => !d)

  if (import.meta.env.DEV && StudioPage && pathname.startsWith("/studio")) {
    return (
      <Suspense fallback={<PageLoader label="Style Studio" />}>
        <StudioPage
          onNavigate={navigate}
          isDark={isDark}
          onToggleDark={toggleDark}
        />
      </Suspense>
    )
  }

  if (pathname.startsWith("/docs")) {
    return (
      <Suspense fallback={<PageLoader label="Documentation" />}>
        <DocsPage
          pathname={pathname}
          onNavigate={navigate}
          isDark={isDark}
          onToggleDark={toggleDark}
        />
      </Suspense>
    )
  }

  if (pathname.startsWith("/examples") || pathname.startsWith("/website")) {
    return (
      <Suspense fallback={<PageLoader label="Examples" />}>
        <WebsiteApp
          onNavigate={navigate}
          isDark={isDark}
          onToggleDark={toggleDark}
        />
      </Suspense>
    )
  }

  if (pathname.startsWith("/components") || pathname.startsWith("/matrix")) {
    const match = pathname.match(/^\/components\/([^/?#]+)/)
    const componentId = match ? decodeURIComponent(match[1]) : undefined
    return (
      <Suspense fallback={<PageLoader label="Components" />}>
        <ComponentsPage
          componentId={componentId}
          onNavigate={navigate}
          isDark={isDark}
          onToggleDark={toggleDark}
        />
      </Suspense>
    )
  }

  return (
    <HomePage
      onNavigate={navigate}
      isDark={isDark}
      onToggleDark={toggleDark}
    />
  )
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Router />
  </StrictMode>
)
