import { STYLES, type ComponentRow } from "./types"

export function MatrixRows({
  rows,
  filterId,
}: {
  rows: ComponentRow[]
  filterId?: string | null
}) {
  const visible = filterId ? rows.filter((r) => r.id === filterId) : rows

  return (
    <>
      {visible.map((row) => (
        <tr
          key={row.id}
          className="border-b last:border-b-0 border-border hover:bg-muted/10 transition-colors"
        >
          <td className="w-40 p-4 align-top border-r border-border bg-muted/20">
            <div className="font-bold text-sm text-foreground">{row.title}</div>
            <div className="text-[11px] font-mono text-muted-foreground mt-0.5 break-all">
              {row.primitive}
            </div>
          </td>
          {STYLES.map((style) => (
            <td
              key={`${row.id}-${style.id}`}
              className={`p-4 align-top border-r last:border-r-0 border-border ${style.cellBg}`}
            >
              {row.renderCell(style.id)}
            </td>
          ))}
        </tr>
      ))}
    </>
  )
}
