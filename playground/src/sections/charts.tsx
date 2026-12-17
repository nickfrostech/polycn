import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

import { MatrixRows } from "./matrix-table"
import { pick, type ComponentRow } from "./types"

import * as DefaultChart from "../generated/default/chart"
import * as FrostedChart from "../generated/frosted/chart"
import * as CrystalChart from "../generated/crystal/chart"
import * as BrutalChart from "../generated/brutal/chart"
import * as VanguardChart from "../generated/vanguard/chart"

const CHARTS = {
  default: DefaultChart,
  frosted: FrostedChart,
  crystal: CrystalChart,
  brutal: BrutalChart,
  vanguard: VanguardChart,
}

const SAMPLE_CHART_DATA = [
  { month: "Jan", count: 18 },
  { month: "Feb", count: 32 },
  { month: "Mar", count: 46 },
  { month: "Apr", count: 58 },
]
const SAMPLE_CHART_CONFIG = {
  count: { label: "Components", color: "var(--primary)" },
}

export const ROWS: ComponentRow[] = [
  {
    id: "chart",
    title: "Chart",
    primitive: "recharts",
    renderCell: (style) => {
      const Ch = pick(CHARTS, style)
      return (
        <Ch.ChartContainer config={SAMPLE_CHART_CONFIG} className="h-32 w-full">
          <BarChart data={SAMPLE_CHART_DATA}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <Ch.ChartTooltip content={<Ch.ChartTooltipContent />} />
            <Bar dataKey="count" fill="var(--color-count)" radius={4} />
          </BarChart>
        </Ch.ChartContainer>
      )
    },
  },
]

export default function SectionView({ filterId }: { filterId?: string | null }) {
  return <MatrixRows rows={ROWS} filterId={filterId} />
}
