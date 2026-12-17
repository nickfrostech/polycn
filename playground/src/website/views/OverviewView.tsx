import { useState } from "react"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import {
  Activity,
  ArrowUpRight,
  ChevronsUpDown,
  Info,
  Sparkles,
  TrendingUp,
} from "lucide-react"

import type { StyleKit } from "../kits"

const REVENUE_DATA = [
  { month: "Jan", revenue: 18400, active: 420 },
  { month: "Feb", revenue: 24900, active: 590 },
  { month: "Mar", revenue: 31200, active: 740 },
  { month: "Apr", revenue: 38600, active: 890 },
  { month: "May", revenue: 46100, active: 1120 },
  { month: "Jun", revenue: 54800, active: 1380 },
]

const CHART_CONFIG = {
  revenue: { label: "MRR ($)", color: "var(--primary)" },
}

const HIGHLIGHTS = [
  {
    title: "Polymorphic Design Tokens",
    body: "Switch between Minimal, Frosted, Crystal, Brutal, and Vanguard without touching component code.",
    tag: "5 Styles",
  },
  {
    title: "68 Base UI Primitives",
    body: "Full shadcn/ui parity compiled statically into zero-runtime-overhead TSX files.",
    tag: "340 Items",
  },
  {
    title: "One-Command Hot Swap",
    body: "Run polycn switch crystal to restyle every installed UI component in seconds.",
    tag: "CLI Ready",
  },
]

const ACTIVITY_FEED = [
  { user: "Ada L.", action: "Published crystal/dialog v1.4", time: "2m ago" },
  { user: "Kofi M.", action: "Switched workspace to Vanguard", time: "14m ago" },
  { user: "Yuki T.", action: "Merged 340 smoke tests", time: "41m ago" },
  { user: "Sam R.", action: "Deployed static registry to edge", time: "1h ago" },
  { user: "Elena V.", action: "Updated brutal shadow tokens", time: "3h ago" },
]

export function OverviewView({
  kit,
  styleName,
}: {
  kit: StyleKit
  styleName: string
}) {
  const [releaseOpen, setReleaseOpen] = useState(true)
  const {
    Accordion,
    Alert,
    AspectRatio,
    Avatar,
    Badge,
    Button,
    Card,
    Carousel,
    Chart,
    Collapsible,
    Progress,
    ScrollArea,
    Separator,
    Tabs,
    Typography,
  } = kit

  return (
    <div className="space-y-6">
      {/* Hero Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <Badge.Badge variant="secondary">Live Style: {styleName}</Badge.Badge>
            <Badge.Badge variant="outline">68 Components</Badge.Badge>
          </div>
          <Typography.TypographyH2 className="border-b-0 pb-0">
            Acme Studio Workspace
          </Typography.TypographyH2>
          <Typography.TypographyMuted>
            Switch design styles & color palettes in the sidebar to verify visual
            cohesion across every surface.
          </Typography.TypographyMuted>
        </div>
        <div className="flex items-center gap-2">
          <Button.Button variant="outline" size="sm">
            Export Report
          </Button.Button>
          <Button.Button size="sm">
            <Sparkles className="size-3.5" />
            New Deployment
          </Button.Button>
        </div>
      </div>

      {/* Alert Banner */}
      <Alert.Alert>
        <Info className="size-4" />
        <Alert.AlertTitle>Design System Stress-Test Active</Alert.AlertTitle>
        <Alert.AlertDescription>
          Every widget on this page is rendered live from{" "}
          <Typography.TypographyInlineCode>
            generated/{styleName}/
          </Typography.TypographyInlineCode>
          . Switch styles on the left to inspect spacing, borders, contrast, and
          shadows.
        </Alert.AlertDescription>
      </Alert.Alert>

      {/* KPI Row */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card.Card>
          <Card.CardHeader className="pb-2">
            <Card.CardDescription>Monthly Recurring Revenue</Card.CardDescription>
            <Card.CardTitle className="text-2xl flex items-center justify-between">
              <span>$54,800</span>
              <Badge.Badge>+18.9%</Badge.Badge>
            </Card.CardTitle>
          </Card.CardHeader>
          <Card.CardContent className="space-y-2">
            <Progress.Progress value={78}>
              <Progress.ProgressTrack>
                <Progress.ProgressIndicator />
              </Progress.ProgressTrack>
            </Progress.Progress>
            <p className="text-xs text-muted-foreground">78% of Q4 target</p>
          </Card.CardContent>
        </Card.Card>

        <Card.Card>
          <Card.CardHeader className="pb-2">
            <Card.CardDescription>Active Workspaces</Card.CardDescription>
            <Card.CardTitle className="text-2xl flex items-center justify-between">
              <span>1,380</span>
              <TrendingUp className="size-4 text-primary" />
            </Card.CardTitle>
          </Card.CardHeader>
          <Card.CardContent className="space-y-2">
            <Progress.Progress value={92}>
              <Progress.ProgressTrack>
                <Progress.ProgressIndicator />
              </Progress.ProgressTrack>
            </Progress.Progress>
            <p className="text-xs text-muted-foreground">99.98% uptime SLA</p>
          </Card.CardContent>
        </Card.Card>

        <Card.Card>
          <Card.CardHeader className="pb-2">
            <Card.CardDescription>Registry Installs</Card.CardDescription>
            <Card.CardTitle className="text-2xl flex items-center justify-between">
              <span>24.6k</span>
              <Activity className="size-4 text-primary" />
            </Card.CardTitle>
          </Card.CardHeader>
          <Card.CardContent className="space-y-2">
            <Progress.Progress value={64}>
              <Progress.ProgressTrack>
                <Progress.ProgressIndicator />
              </Progress.ProgressTrack>
            </Progress.Progress>
            <p className="text-xs text-muted-foreground">
              340 compiled static items
            </p>
          </Card.CardContent>
        </Card.Card>
      </div>

      {/* Main Analytics + Activity Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card.Card className="lg:col-span-2">
          <Card.CardHeader>
            <Card.CardTitle>Revenue Growth</Card.CardTitle>
            <Card.CardDescription>
              6-month recurring revenue across all active plans
            </Card.CardDescription>
          </Card.CardHeader>
          <Card.CardContent>
            <Chart.ChartContainer config={CHART_CONFIG} className="h-56 w-full">
              <BarChart data={REVENUE_DATA}>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <Chart.ChartTooltip content={<Chart.ChartTooltipContent />} />
                <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
              </BarChart>
            </Chart.ChartContainer>
          </Card.CardContent>
        </Card.Card>

        <Card.Card>
          <Card.CardHeader>
            <Card.CardTitle>Recent Activity</Card.CardTitle>
            <Card.CardDescription>Live team deployment feed</Card.CardDescription>
          </Card.CardHeader>
          <Card.CardContent>
            <ScrollArea.ScrollArea className="h-56 pr-2">
              <div className="space-y-3">
                {ACTIVITY_FEED.map((entry, idx) => (
                  <div key={entry.user}>
                    <div className="flex items-start gap-2.5">
                      <Avatar.Avatar className="size-7">
                        <Avatar.AvatarFallback>
                          {entry.user.slice(0, 2).toUpperCase()}
                        </Avatar.AvatarFallback>
                      </Avatar.Avatar>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold truncate">
                          {entry.user}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {entry.action}
                        </p>
                      </div>
                      <span className="text-[10px] text-muted-foreground whitespace-nowrap">
                        {entry.time}
                      </span>
                    </div>
                    {idx < ACTIVITY_FEED.length - 1 && (
                      <Separator.Separator className="mt-3" />
                    )}
                  </div>
                ))}
              </div>
            </ScrollArea.ScrollArea>
          </Card.CardContent>
        </Card.Card>
      </div>

      {/* Tabs + Carousel + AspectRatio + Accordion/Collapsible */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card.Card>
          <Card.CardHeader>
            <Card.CardTitle>Release Highlights</Card.CardTitle>
            <Card.CardDescription>
              Interactive tabs, carousel, and media aspect ratio
            </Card.CardDescription>
          </Card.CardHeader>
          <Card.CardContent className="space-y-4">
            <Tabs.Tabs defaultValue="carousel">
              <Tabs.TabsList>
                <Tabs.TabsTrigger value="carousel">Highlights</Tabs.TabsTrigger>
                <Tabs.TabsTrigger value="preview">Media</Tabs.TabsTrigger>
                <Tabs.TabsTrigger value="notes">Notes</Tabs.TabsTrigger>
              </Tabs.TabsList>

              <Tabs.TabsContent value="carousel" className="pt-3">
                <div className="px-10">
                  <Carousel.Carousel className="w-full">
                    <Carousel.CarouselContent>
                      {HIGHLIGHTS.map((item) => (
                        <Carousel.CarouselItem key={item.title}>
                          <div className="space-y-2 p-2">
                            <Badge.Badge variant="outline">
                              {item.tag}
                            </Badge.Badge>
                            <Typography.TypographyH4>
                              {item.title}
                            </Typography.TypographyH4>
                            <Typography.TypographyMuted>
                              {item.body}
                            </Typography.TypographyMuted>
                          </div>
                        </Carousel.CarouselItem>
                      ))}
                    </Carousel.CarouselContent>
                    <Carousel.CarouselPrevious />
                    <Carousel.CarouselNext />
                  </Carousel.Carousel>
                </div>
              </Tabs.TabsContent>

              <Tabs.TabsContent value="preview" className="pt-3">
                <AspectRatio.AspectRatio ratio={16 / 9}>
                  <div className="flex size-full flex-col items-center justify-center gap-2 bg-primary/10 p-4 text-center">
                    <Sparkles className="size-6 text-primary" />
                    <span className="text-sm font-semibold">
                      16:9 Responsive Media Frame
                    </span>
                    <Button.Button variant="outline" size="sm">
                      Inspect <ArrowUpRight className="size-3.5" />
                    </Button.Button>
                  </div>
                </AspectRatio.AspectRatio>
              </Tabs.TabsContent>

              <Tabs.TabsContent value="notes" className="pt-3 space-y-2">
                <Typography.TypographyBlockquote className="mt-0">
                  One component contract. Five interchangeable aesthetic forms.
                </Typography.TypographyBlockquote>
                <Typography.TypographyList className="my-2 text-xs">
                  <li>Zero runtime theme engine overhead</li>
                  <li>100% Tailwind CSS v4 + Base UI primitives</li>
                </Typography.TypographyList>
              </Tabs.TabsContent>
            </Tabs.Tabs>
          </Card.CardContent>
        </Card.Card>

        <Card.Card>
          <Card.CardHeader>
            <Card.CardTitle>FAQ & Release Checklist</Card.CardTitle>
            <Card.CardDescription>
              Accordion and Collapsible disclosure surfaces
            </Card.CardDescription>
          </Card.CardHeader>
          <Card.CardContent className="space-y-4">
            <Accordion.Accordion defaultValue={["q1"]}>
              <Accordion.AccordionItem value="q1">
                <Accordion.AccordionTrigger>
                  How does style switching work?
                </Accordion.AccordionTrigger>
                <Accordion.AccordionContent>
                  Every style shares identical props and filenames, so swapping
                  styles never breaks imports.
                </Accordion.AccordionContent>
              </Accordion.AccordionItem>
              <Accordion.AccordionItem value="q2">
                <Accordion.AccordionTrigger>
                  Does it support Light & Dark mode?
                </Accordion.AccordionTrigger>
                <Accordion.AccordionContent>
                  Yes — all 5 styles adapt to light, dark, and custom accent
                  palettes automatically.
                </Accordion.AccordionContent>
              </Accordion.AccordionItem>
            </Accordion.Accordion>

            <Separator.Separator />

            <Collapsible.Collapsible
              open={releaseOpen}
              onOpenChange={setReleaseOpen}
              className="space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold">
                  v0.1.0 Shipped Artifacts
                </span>
                <Collapsible.CollapsibleTrigger
                  render={
                    <Button.Button variant="ghost" size="icon-xs">
                      <ChevronsUpDown className="size-3.5" />
                    </Button.Button>
                  }
                />
              </div>
              <Collapsible.CollapsibleContent className="space-y-1.5 text-xs text-muted-foreground">
                <div>• dist/r/registry.json (340 static items)</div>
                <div>• packages/cli (polycn init / add / switch)</div>
              </Collapsible.CollapsibleContent>
            </Collapsible.Collapsible>
          </Card.CardContent>
        </Card.Card>
      </div>
    </div>
  )
}
