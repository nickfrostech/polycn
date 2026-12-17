import type { ColumnDef } from "@tanstack/react-table"
import { Settings, Sparkles } from "lucide-react"

import { MatrixRows } from "./matrix-table"
import { pick, type ComponentRow } from "./types"

import * as DefaultCard from "../generated/default/card"
import * as FrostedCard from "../generated/frosted/card"
import * as CrystalCard from "../generated/crystal/card"
import * as BrutalCard from "../generated/brutal/card"
import * as VanguardCard from "../generated/vanguard/card"

import * as DefaultCalendar from "../generated/default/calendar"
import * as FrostedCalendar from "../generated/frosted/calendar"
import * as CrystalCalendar from "../generated/crystal/calendar"
import * as BrutalCalendar from "../generated/brutal/calendar"
import * as VanguardCalendar from "../generated/vanguard/calendar"

import * as DefaultDatePicker from "../generated/default/date-picker"
import * as FrostedDatePicker from "../generated/frosted/date-picker"
import * as CrystalDatePicker from "../generated/crystal/date-picker"
import * as BrutalDatePicker from "../generated/brutal/date-picker"
import * as VanguardDatePicker from "../generated/vanguard/date-picker"

import * as DefaultCombobox from "../generated/default/combobox"
import * as FrostedCombobox from "../generated/frosted/combobox"
import * as CrystalCombobox from "../generated/crystal/combobox"
import * as BrutalCombobox from "../generated/brutal/combobox"
import * as VanguardCombobox from "../generated/vanguard/combobox"

import * as DefaultCommand from "../generated/default/command"
import * as FrostedCommand from "../generated/frosted/command"
import * as CrystalCommand from "../generated/crystal/command"
import * as BrutalCommand from "../generated/brutal/command"
import * as VanguardCommand from "../generated/vanguard/command"

import * as DefaultDataTable from "../generated/default/data-table"
import * as FrostedDataTable from "../generated/frosted/data-table"
import * as CrystalDataTable from "../generated/crystal/data-table"
import * as BrutalDataTable from "../generated/brutal/data-table"
import * as VanguardDataTable from "../generated/vanguard/data-table"

import * as DefaultCarousel from "../generated/default/carousel"
import * as FrostedCarousel from "../generated/frosted/carousel"
import * as CrystalCarousel from "../generated/crystal/carousel"
import * as BrutalCarousel from "../generated/brutal/carousel"
import * as VanguardCarousel from "../generated/vanguard/carousel"

import * as DefaultDirection from "../generated/default/direction"
import * as FrostedDirection from "../generated/frosted/direction"
import * as CrystalDirection from "../generated/crystal/direction"
import * as BrutalDirection from "../generated/brutal/direction"
import * as VanguardDirection from "../generated/vanguard/direction"

const CARDS = {
  default: DefaultCard,
  frosted: FrostedCard,
  crystal: CrystalCard,
  brutal: BrutalCard,
  vanguard: VanguardCard,
}
const CALENDARS = {
  default: DefaultCalendar,
  frosted: FrostedCalendar,
  crystal: CrystalCalendar,
  brutal: BrutalCalendar,
  vanguard: VanguardCalendar,
}
const DATE_PICKERS = {
  default: DefaultDatePicker,
  frosted: FrostedDatePicker,
  crystal: CrystalDatePicker,
  brutal: BrutalDatePicker,
  vanguard: VanguardDatePicker,
}
const COMBOBOXES = {
  default: DefaultCombobox,
  frosted: FrostedCombobox,
  crystal: CrystalCombobox,
  brutal: BrutalCombobox,
  vanguard: VanguardCombobox,
}
const COMMANDS = {
  default: DefaultCommand,
  frosted: FrostedCommand,
  crystal: CrystalCommand,
  brutal: BrutalCommand,
  vanguard: VanguardCommand,
}
const DATA_TABLES = {
  default: DefaultDataTable,
  frosted: FrostedDataTable,
  crystal: CrystalDataTable,
  brutal: BrutalDataTable,
  vanguard: VanguardDataTable,
}
const CAROUSELS = {
  default: DefaultCarousel,
  frosted: FrostedCarousel,
  crystal: CrystalCarousel,
  brutal: BrutalCarousel,
  vanguard: VanguardCarousel,
}
const DIRECTIONS = {
  default: DefaultDirection,
  frosted: FrostedDirection,
  crystal: CrystalDirection,
  brutal: BrutalDirection,
  vanguard: VanguardDirection,
}

type SampleRow = { id: string; style: string; items: number }
const SAMPLE_TABLE_DATA: SampleRow[] = [
  { id: "01", style: "Default", items: 58 },
  { id: "02", style: "Crystal", items: 58 },
  { id: "03", style: "Brutal", items: 58 },
]
const SAMPLE_TABLE_COLUMNS: ColumnDef<SampleRow>[] = [
  { accessorKey: "style", header: "Style" },
  { accessorKey: "items", header: "Items" },
]
const COMBOBOX_ITEMS = ["Default", "Frosted", "Crystal", "Brutal", "Vanguard"]

export const ROWS: ComponentRow[] = [
  {
    id: "calendar",
    title: "Calendar",
    primitive: "react-day-picker",
    renderCell: (style) => {
      const Cal = pick(CALENDARS, style)
      return (
        <Cal.Calendar
          mode="single"
          selected={new Date(2026, 11, 19)}
          className="mx-auto scale-90 origin-top"
        />
      )
    },
  },
  {
    id: "date-picker",
    title: "Date Picker",
    primitive: "Popover + Calendar",
    renderCell: (style) => {
      const DP = pick(DATE_PICKERS, style)
      return <DP.DatePicker placeholder="Select release date" />
    },
  },
  {
    id: "combobox",
    title: "Combobox",
    primitive: "@base-ui/react/combobox",
    renderCell: (style) => {
      const CB = pick(COMBOBOXES, style)
      return (
        <CB.Combobox items={COMBOBOX_ITEMS} defaultValue="Crystal">
          <CB.ComboboxInput placeholder="Search styles..." showClear />
          <CB.ComboboxContent>
            <CB.ComboboxEmpty>No style found.</CB.ComboboxEmpty>
            <CB.ComboboxList>
              {(item: string) => (
                <CB.ComboboxItem key={item} value={item}>
                  {item}
                </CB.ComboboxItem>
              )}
            </CB.ComboboxList>
          </CB.ComboboxContent>
        </CB.Combobox>
      )
    },
  },
  {
    id: "command",
    title: "Command",
    primitive: "cmdk",
    renderCell: (style) => {
      const Cmd = pick(COMMANDS, style)
      return (
        <Cmd.Command>
          <Cmd.CommandInput placeholder="Type a command..." />
          <Cmd.CommandList>
            <Cmd.CommandEmpty>No results.</Cmd.CommandEmpty>
            <Cmd.CommandGroup heading="Actions">
              <Cmd.CommandItem>
                <Sparkles />
                <span>Switch style</span>
                <Cmd.CommandShortcut>⌘K</Cmd.CommandShortcut>
              </Cmd.CommandItem>
              <Cmd.CommandItem>
                <Settings />
                <span>Preferences</span>
                <Cmd.CommandShortcut>⌘,</Cmd.CommandShortcut>
              </Cmd.CommandItem>
            </Cmd.CommandGroup>
          </Cmd.CommandList>
        </Cmd.Command>
      )
    },
  },
  {
    id: "data-table",
    title: "Data Table",
    primitive: "@tanstack/react-table",
    renderCell: (style) => {
      const DT = pick(DATA_TABLES, style)
      return (
        <DT.DataTable
          columns={SAMPLE_TABLE_COLUMNS}
          data={SAMPLE_TABLE_DATA}
          searchKey="style"
          searchPlaceholder="Filter styles..."
          pageSize={3}
        />
      )
    },
  },
  {
    id: "carousel",
    title: "Carousel",
    primitive: "embla-carousel-react",
    renderCell: (style) => {
      const Car = pick(CAROUSELS, style)
      const C = pick(CARDS, style)
      return (
        <div className="px-10">
          <Car.Carousel className="w-full">
            <Car.CarouselContent>
              {[1, 2, 3].map((n) => (
                <Car.CarouselItem key={n}>
                  <C.Card className="p-4 text-center">
                    <span className="text-sm font-semibold">Slide {n}</span>
                  </C.Card>
                </Car.CarouselItem>
              ))}
            </Car.CarouselContent>
            <Car.CarouselPrevious />
            <Car.CarouselNext />
          </Car.Carousel>
        </div>
      )
    },
  },
  {
    id: "direction",
    title: "Direction",
    primitive: "@base-ui/react/direction-provider",
    renderCell: (style) => {
      const Dir = pick(DIRECTIONS, style)
      return (
        <Dir.DirectionProvider direction="rtl">
          <Dir.DirectionContainer className="flex items-center justify-between gap-2">
            <span className="font-medium">مرحبا PolyCN</span>
            <span className="text-xs opacity-60">RTL</span>
          </Dir.DirectionContainer>
        </Dir.DirectionProvider>
      )
    },
  },
]

export default function SectionView({ filterId }: { filterId?: string | null }) {
  return <MatrixRows rows={ROWS} filterId={filterId} />
}
