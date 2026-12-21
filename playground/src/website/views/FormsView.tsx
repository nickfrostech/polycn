import { useForm } from "react-hook-form"
import { Bold, Italic, Underline } from "lucide-react"

import type { StyleKit } from "../kits"

const FRAMEWORKS = ["Next.js", "Vite", "Astro", "Remix", "TanStack Start"]

export function FormsView({ kit }: { kit: StyleKit }) {
  const form = useForm({
    defaultValues: {
      workspace: "PolyCN Studio",
      email: "team@polycn.dev",
      bio: "Building polymorphic interfaces with Base UI and Tailwind CSS v4.",
    },
  })

  const {
    Button,
    Calendar,
    Card,
    Checkbox,
    Combobox,
    DatePicker,
    Direction,
    Field,
    Form,
    Input,
    InputOtp,
    Label,
    NativeSelect,
    RadioGroup,
    Select,
    Separator,
    Slider,
    Switch,
    Textarea,
    Toggle,
    ToggleGroup,
  } = kit

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Left: Account Form + Field + Selectors */}
      <Card.Card>
        <Card.CardHeader>
          <Card.CardTitle>Workspace Profile</Card.CardTitle>
          <Card.CardDescription>
            react-hook-form, Field, Input, Textarea, Select, NativeSelect &
            Combobox
          </Card.CardDescription>
        </Card.CardHeader>
        <Card.CardContent className="space-y-5">
          <Form.Form {...form}>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="space-y-4"
            >
              <Form.FormField
                control={form.control}
                name="workspace"
                render={({ field }) => (
                  <Form.FormItem>
                    <Form.FormLabel>Workspace Name</Form.FormLabel>
                    <Form.FormControl>
                      <Input.Input {...field} />
                    </Form.FormControl>
                    <Form.FormDescription>
                      Shown across your public registry pages.
                    </Form.FormDescription>
                    <Form.FormMessage />
                  </Form.FormItem>
                )}
              />

              <Field.Field>
                <Field.FieldLabel htmlFor="web-bio">Description</Field.FieldLabel>
                <Textarea.Textarea
                  id="web-bio"
                  rows={3}
                  defaultValue="Building polymorphic interfaces with Base UI and Tailwind CSS v4."
                />
              </Field.Field>
            </form>
          </Form.Form>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label.Label>Primary Style (Select)</Label.Label>
              <Select.Select defaultValue="crystal">
                <Select.SelectTrigger className="w-full">
                  <Select.SelectValue placeholder="Choose style" />
                </Select.SelectTrigger>
                <Select.SelectContent>
                  <Select.SelectItem value="default">Default</Select.SelectItem>
                  <Select.SelectItem value="frosted">Frosted</Select.SelectItem>
                  <Select.SelectItem value="crystal">Crystal</Select.SelectItem>
                  <Select.SelectItem value="brutal">Brutal</Select.SelectItem>
                  <Select.SelectItem value="vanguard">Vanguard</Select.SelectItem>
                </Select.SelectContent>
              </Select.Select>
            </div>

            <div className="space-y-1.5">
              <Label.Label>Region (Native Select)</Label.Label>
              <NativeSelect.NativeSelect defaultValue="us-east" className="w-full">
                <NativeSelect.NativeSelectOption value="us-east">
                  US East (iad1)
                </NativeSelect.NativeSelectOption>
                <NativeSelect.NativeSelectOption value="eu-west">
                  EU West (fra1)
                </NativeSelect.NativeSelectOption>
                <NativeSelect.NativeSelectOption value="ap-south">
                  AP South (sin1)
                </NativeSelect.NativeSelectOption>
              </NativeSelect.NativeSelect>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label.Label>Framework (Combobox)</Label.Label>
            <Combobox.Combobox items={FRAMEWORKS} defaultValue="Vite">
              <Combobox.ComboboxInput
                placeholder="Search framework..."
                showClear
                className="w-full"
              />
              <Combobox.ComboboxContent>
                <Combobox.ComboboxEmpty>No framework found.</Combobox.ComboboxEmpty>
                <Combobox.ComboboxList>
                  {(item: string) => (
                    <Combobox.ComboboxItem key={item} value={item}>
                      {item}
                    </Combobox.ComboboxItem>
                  )}
                </Combobox.ComboboxList>
              </Combobox.ComboboxContent>
            </Combobox.Combobox>
          </div>

          <Separator.Separator />

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Checkbox.Checkbox id="web-alerts" defaultChecked />
                <Label.Label htmlFor="web-alerts">
                  Enable release alerts
                </Label.Label>
              </div>
              <div className="flex items-center gap-2">
                <Switch.Switch id="web-auto" defaultChecked />
                <Label.Label htmlFor="web-auto">Auto-sync</Label.Label>
              </div>
            </div>

            <RadioGroup.RadioGroup defaultValue="pro" className="flex gap-4">
              <label className="flex items-center gap-2 text-xs">
                <RadioGroup.RadioGroupItem value="free" />
                <span>Starter</span>
              </label>
              <label className="flex items-center gap-2 text-xs">
                <RadioGroup.RadioGroupItem value="pro" />
                <span>Pro</span>
              </label>
              <label className="flex items-center gap-2 text-xs">
                <RadioGroup.RadioGroupItem value="enterprise" />
                <span>Enterprise</span>
              </label>
            </RadioGroup.RadioGroup>

            <div className="space-y-1.5 pt-1">
              <Label.Label>Rate Limit Threshold</Label.Label>
              <Slider.Slider defaultValue={[65]} max={100} />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Toggle.Toggle variant="outline" aria-label="Toggle bold">
                <Bold className="size-4" />
              </Toggle.Toggle>
              <ToggleGroup.ToggleGroup defaultValue={["bold"]} variant="outline">
                <ToggleGroup.ToggleGroupItem value="bold" aria-label="Bold">
                  <Bold className="size-4" />
                </ToggleGroup.ToggleGroupItem>
                <ToggleGroup.ToggleGroupItem value="italic" aria-label="Italic">
                  <Italic className="size-4" />
                </ToggleGroup.ToggleGroupItem>
                <ToggleGroup.ToggleGroupItem
                  value="underline"
                  aria-label="Underline"
                >
                  <Underline className="size-4" />
                </ToggleGroup.ToggleGroupItem>
              </ToggleGroup.ToggleGroup>
            </div>
          </div>
        </Card.CardContent>
        <Card.CardFooter className="justify-end gap-2">
          <Button.Button variant="outline" size="sm">
            Reset
          </Button.Button>
          <Button.Button size="sm">Save Settings</Button.Button>
        </Card.CardFooter>
      </Card.Card>

      {/* Right: Security OTP + Scheduling Calendar + DatePicker + RTL Direction */}
      <div className="space-y-6">
        <Card.Card>
          <Card.CardHeader>
            <Card.CardTitle>Two-Factor Verification (Input OTP)</Card.CardTitle>
            <Card.CardDescription>
              Enter your 6-digit authenticator code
            </Card.CardDescription>
          </Card.CardHeader>
          <Card.CardContent className="space-y-4">
            <InputOtp.InputOTP maxLength={6} defaultValue="4281">
              <InputOtp.InputOTPGroup>
                <InputOtp.InputOTPSlot index={0} />
                <InputOtp.InputOTPSlot index={1} />
                <InputOtp.InputOTPSlot index={2} />
              </InputOtp.InputOTPGroup>
              <InputOtp.InputOTPSeparator />
              <InputOtp.InputOTPGroup>
                <InputOtp.InputOTPSlot index={3} />
                <InputOtp.InputOTPSlot index={4} />
                <InputOtp.InputOTPSlot index={5} />
              </InputOtp.InputOTPGroup>
            </InputOtp.InputOTP>

            <div className="space-y-1.5">
              <Label.Label>Scheduled Release Date (Date Picker)</Label.Label>
              <DatePicker.DatePicker placeholder="Pick launch date" />
            </div>

            <Direction.DirectionProvider direction="rtl">
              <Direction.DirectionContainer className="flex items-center justify-between">
                <span>واجهة متعددة الأنماط — PolyCN</span>
                <span className="text-xs opacity-60">RTL</span>
              </Direction.DirectionContainer>
            </Direction.DirectionProvider>
          </Card.CardContent>
        </Card.Card>

        <Card.Card>
          <Card.CardHeader>
            <Card.CardTitle>Release Calendar</Card.CardTitle>
          </Card.CardHeader>
          <Card.CardContent className="flex justify-center">
            <Calendar.Calendar
              mode="single"
              selected={new Date(2026, 11, 20)}
            />
          </Card.CardContent>
        </Card.Card>
      </div>
    </div>
  )
}
