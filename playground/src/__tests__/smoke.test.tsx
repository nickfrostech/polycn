import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ROWS as AI_AGENTIC_ROWS } from "../sections/ai-agentic"
import { ROWS as CHARTS_ROWS } from "../sections/charts"
import { ROWS as COMPLEX_WIDGETS_ROWS } from "../sections/complex-widgets"
import { ROWS as ESSENTIALS_ROWS } from "../sections/essentials"
import { ROWS as FORM_ERGONOMICS_ROWS } from "../sections/form-ergonomics"
import { ROWS as FORMS_DISCLOSURE_ROWS } from "../sections/forms-disclosure"
import { ROWS as LAYOUT_DATA_ROWS } from "../sections/layout-data"
import { ROWS as OVERLAYS_ROWS } from "../sections/overlays"
import { STYLES, type ComponentRow } from "../sections/types"

const ALL_ROWS: ComponentRow[] = [
  ...ESSENTIALS_ROWS,
  ...FORMS_DISCLOSURE_ROWS,
  ...OVERLAYS_ROWS,
  ...FORM_ERGONOMICS_ROWS,
  ...LAYOUT_DATA_ROWS,
  ...COMPLEX_WIDGETS_ROWS,
  ...CHARTS_ROWS,
  ...AI_AGENTIC_ROWS,
]

describe("PolyCN 340-item generated component smoke tests", () => {
  it("covers all 68 components across all 5 styles (340 combinations)", () => {
    expect(ALL_ROWS).toHaveLength(68)
    expect(STYLES).toHaveLength(5)
    expect(ALL_ROWS.length * STYLES.length).toBe(340)
  })

  for (const row of ALL_ROWS) {
    describe(row.title, () => {
      for (const style of STYLES) {
        it(`renders [${style.id}/${row.id}] without errors`, () => {
          const { container } = render(<>{row.renderCell(style.id)}</>)
          expect(container.firstChild).not.toBeNull()
        })
      }
    })
  }
})
