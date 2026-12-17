import { EmptyBox } from "@esvigy/react"
import type { ColumnDef } from "@tanstack/react-table"
import { ShieldCheck, Zap } from "lucide-react"

import type { StyleKit } from "../kits"

type ProjectRow = {
  id: string
  name: string
  style: string
  status: string
  components: number
}

const PROJECTS: ProjectRow[] = [
  { id: "PRJ-01", name: "Marketing Landing", style: "Crystal", status: "Live", components: 24 },
  { id: "PRJ-02", name: "Admin Console", style: "Default", status: "Live", components: 42 },
  { id: "PRJ-03", name: "Indie Zine Store", style: "Brutal", status: "Review", components: 19 },
  { id: "PRJ-04", name: "Telemetry HUD", style: "Vanguard", status: "Live", components: 31 },
  { id: "PRJ-05", name: "Spatial Docs", style: "Frosted", status: "Draft", components: 16 },
  { id: "PRJ-06", name: "AI Copilot App", style: "Crystal", status: "Live", components: 28 },
]

const COLUMNS: ColumnDef<ProjectRow>[] = [
  { accessorKey: "id", header: "ID" },
  { accessorKey: "name", header: "Project" },
  { accessorKey: "style", header: "Style" },
  { accessorKey: "status", header: "Status" },
  { accessorKey: "components", header: "Components" },
]

export function ProjectsView({ kit }: { kit: StyleKit }) {
  const {
    Badge,
    Button,
    Card,
    DataTable,
    Empty,
    Item,
    Pagination,
    Resizable,
    Skeleton,
    Spinner,
    Table,
  } = kit

  return (
    <div className="space-y-6">
      {/* Data Table */}
      <Card.Card>
        <Card.CardHeader>
          <Card.CardTitle>Workspaces (Data Table)</Card.CardTitle>
          <Card.CardDescription>
            Filterable and paginated @tanstack/react-table dataset
          </Card.CardDescription>
        </Card.CardHeader>
        <Card.CardContent>
          <DataTable.DataTable
            columns={COLUMNS}
            data={PROJECTS}
            searchKey="name"
            searchPlaceholder="Filter projects..."
            pageSize={4}
          />
        </Card.CardContent>
      </Card.Card>

      {/* Split Pane Resizable + Item List */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card.Card>
          <Card.CardHeader>
            <Card.CardTitle>Split Workspace (Resizable)</Card.CardTitle>
            <Card.CardDescription>
              Drag the divider to test handle ergonomics
            </Card.CardDescription>
          </Card.CardHeader>
          <Card.CardContent>
            <Resizable.ResizablePanelGroup
              orientation="horizontal"
              className="h-44 w-full"
            >
              <Resizable.ResizablePanel defaultSize="40%" minSize="25%">
                <div className="flex h-full flex-col justify-between p-3 text-xs">
                  <span className="font-semibold">Explorer</span>
                  <div className="space-y-1 text-muted-foreground">
                    <div>button.tsx</div>
                    <div>card.tsx</div>
                    <div>dialog.tsx</div>
                  </div>
                </div>
              </Resizable.ResizablePanel>
              <Resizable.ResizableHandle withHandle />
              <Resizable.ResizablePanel defaultSize="60%" minSize="30%">
                <div className="flex h-full flex-col items-center justify-center gap-2 p-3 text-xs">
                  <Spinner.Spinner />
                  <span className="text-muted-foreground">
                    Compiling active style...
                  </span>
                </div>
              </Resizable.ResizablePanel>
            </Resizable.ResizablePanelGroup>
          </Card.CardContent>
        </Card.Card>

        <Card.Card>
          <Card.CardHeader>
            <Card.CardTitle>Service Status (Items)</Card.CardTitle>
            <Card.CardDescription>
              Structured rows with media, descriptions, and actions
            </Card.CardDescription>
          </Card.CardHeader>
          <Card.CardContent>
            <Item.ItemGroup>
              <Item.Item variant="outline" size="sm">
                <Item.ItemMedia variant="icon">
                  <ShieldCheck />
                </Item.ItemMedia>
                <Item.ItemContent>
                  <Item.ItemTitle>Registry Validator</Item.ItemTitle>
                  <Item.ItemDescription>
                    340 items verified across 5 styles
                  </Item.ItemDescription>
                </Item.ItemContent>
                <Item.ItemActions>
                  <Badge.Badge>Healthy</Badge.Badge>
                </Item.ItemActions>
              </Item.Item>
              <Item.Item variant="muted" size="sm">
                <Item.ItemMedia variant="icon">
                  <Zap />
                </Item.ItemMedia>
                <Item.ItemContent>
                  <Item.ItemTitle>Edge CDN Cache</Item.ItemTitle>
                  <Item.ItemDescription>
                    Static JSON served in 14ms avg
                  </Item.ItemDescription>
                </Item.ItemContent>
                <Item.ItemActions>
                  <Button.Button variant="outline" size="sm">
                    Purge
                  </Button.Button>
                </Item.ItemActions>
              </Item.Item>
            </Item.ItemGroup>
          </Card.CardContent>
        </Card.Card>
      </div>

      {/* Invoices Table + Pagination + Empty + Skeleton */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card.Card>
          <Card.CardHeader>
            <Card.CardTitle>Billing Ledger (Table + Pagination)</Card.CardTitle>
          </Card.CardHeader>
          <Card.CardContent className="space-y-4">
            <Table.Table>
              <Table.TableHeader>
                <Table.TableRow>
                  <Table.TableHead>Invoice</Table.TableHead>
                  <Table.TableHead>Plan</Table.TableHead>
                  <Table.TableHead className="text-right">Amount</Table.TableHead>
                </Table.TableRow>
              </Table.TableHeader>
              <Table.TableBody>
                <Table.TableRow>
                  <Table.TableCell className="font-medium">INV-104</Table.TableCell>
                  <Table.TableCell>Pro Team</Table.TableCell>
                  <Table.TableCell className="text-right">$99.00</Table.TableCell>
                </Table.TableRow>
                <Table.TableRow>
                  <Table.TableCell className="font-medium">INV-105</Table.TableCell>
                  <Table.TableCell>Pro Team</Table.TableCell>
                  <Table.TableCell className="text-right">$99.00</Table.TableCell>
                </Table.TableRow>
              </Table.TableBody>
            </Table.Table>
            <Pagination.Pagination>
              <Pagination.PaginationContent>
                <Pagination.PaginationItem>
                  <Pagination.PaginationPrevious href="#prev" text="" />
                </Pagination.PaginationItem>
                <Pagination.PaginationItem>
                  <Pagination.PaginationLink href="#1">1</Pagination.PaginationLink>
                </Pagination.PaginationItem>
                <Pagination.PaginationItem>
                  <Pagination.PaginationLink href="#2" isActive>
                    2
                  </Pagination.PaginationLink>
                </Pagination.PaginationItem>
                <Pagination.PaginationItem>
                  <Pagination.PaginationEllipsis />
                </Pagination.PaginationItem>
                <Pagination.PaginationItem>
                  <Pagination.PaginationNext href="#next" text="" />
                </Pagination.PaginationItem>
              </Pagination.PaginationContent>
            </Pagination.Pagination>
          </Card.CardContent>
        </Card.Card>

        <div className="space-y-4">
          <Empty.Empty>
            <Empty.EmptyHeader>
              <Empty.EmptyMedia>
                <EmptyBox
                  animated
                  color="var(--primary)"
                  secondaryColor="var(--muted)"
                  className="size-24"
                />
              </Empty.EmptyMedia>
              <Empty.EmptyTitle>No archived releases</Empty.EmptyTitle>
              <Empty.EmptyDescription>
                Archived component snapshots will appear here once created.
              </Empty.EmptyDescription>
            </Empty.EmptyHeader>
            <Empty.EmptyContent>
              <Button.Button variant="outline" size="sm">
                Create Snapshot
              </Button.Button>
            </Empty.EmptyContent>
          </Empty.Empty>

          <Card.Card className="p-4">
            <div className="flex items-center gap-3">
              <Skeleton.Skeleton className="size-10 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton.Skeleton className="h-3.5 w-1/2" />
                <Skeleton.Skeleton className="h-3 w-3/4" />
              </div>
              <Spinner.Spinner />
            </div>
          </Card.Card>
        </div>
      </div>
    </div>
  )
}
