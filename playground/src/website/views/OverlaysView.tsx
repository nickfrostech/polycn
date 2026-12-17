import { Settings, Sparkles } from "lucide-react"

import type { StyleKit } from "../kits"

export function OverlaysView({
  kit,
  styleName,
}: {
  kit: StyleKit
  styleName: string
}) {
  const {
    AlertDialog,
    Avatar,
    Button,
    Card,
    Command,
    ContextMenu,
    Dialog,
    Drawer,
    DropdownMenu,
    HoverCard,
    Input,
    Kbd,
    Label,
    Popover,
    Sheet,
    Sonner,
    Toast,
    Tooltip,
  } = kit

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Modals & Drawers */}
      <Card.Card>
        <Card.CardHeader>
          <Card.CardTitle>Dialogs, Sheets & Drawers</Card.CardTitle>
          <Card.CardDescription>
            Modal overlays styled in {styleName}
          </Card.CardDescription>
        </Card.CardHeader>
        <Card.CardContent className="flex flex-wrap gap-3">
          <Dialog.Dialog>
            <Dialog.DialogTrigger
              render={
                <Button.Button variant="outline" size="sm">
                  Open Dialog
                </Button.Button>
              }
            />
            <Dialog.DialogContent>
              <Dialog.DialogHeader>
                <Dialog.DialogTitle>Edit Workspace</Dialog.DialogTitle>
                <Dialog.DialogDescription>
                  Changes apply immediately across your active style.
                </Dialog.DialogDescription>
              </Dialog.DialogHeader>
              <div className="grid gap-2 py-2">
                <Label.Label htmlFor="ov-name">Name</Label.Label>
                <Input.Input id="ov-name" defaultValue="Acme Studio" />
              </div>
              <Dialog.DialogFooter>
                <Dialog.DialogClose
                  render={<Button.Button variant="outline">Cancel</Button.Button>}
                />
                <Dialog.DialogClose
                  render={<Button.Button>Save</Button.Button>}
                />
              </Dialog.DialogFooter>
            </Dialog.DialogContent>
          </Dialog.Dialog>

          <AlertDialog.AlertDialog>
            <AlertDialog.AlertDialogTrigger
              render={
                <Button.Button variant="destructive" size="sm">
                  Alert Dialog
                </Button.Button>
              }
            />
            <AlertDialog.AlertDialogContent>
              <AlertDialog.AlertDialogHeader>
                <AlertDialog.AlertDialogTitle>
                  Delete workspace?
                </AlertDialog.AlertDialogTitle>
                <AlertDialog.AlertDialogDescription>
                  This action cannot be undone and removes all compiled items.
                </AlertDialog.AlertDialogDescription>
              </AlertDialog.AlertDialogHeader>
              <AlertDialog.AlertDialogFooter>
                <AlertDialog.AlertDialogCancel>Cancel</AlertDialog.AlertDialogCancel>
                <AlertDialog.AlertDialogAction variant="destructive">
                  Delete
                </AlertDialog.AlertDialogAction>
              </AlertDialog.AlertDialogFooter>
            </AlertDialog.AlertDialogContent>
          </AlertDialog.AlertDialog>

          <Sheet.Sheet>
            <Sheet.SheetTrigger
              render={
                <Button.Button variant="outline" size="sm">
                  Open Sheet
                </Button.Button>
              }
            />
            <Sheet.SheetContent side="right">
              <Sheet.SheetHeader>
                <Sheet.SheetTitle>Slide-Over Inspector</Sheet.SheetTitle>
                <Sheet.SheetDescription>
                  Inspect tokens and layout geometry.
                </Sheet.SheetDescription>
              </Sheet.SheetHeader>
              <Sheet.SheetFooter>
                <Sheet.SheetClose
                  render={<Button.Button>Done</Button.Button>}
                />
              </Sheet.SheetFooter>
            </Sheet.SheetContent>
          </Sheet.Sheet>

          <Drawer.Drawer>
            <Drawer.DrawerTrigger
              render={
                <Button.Button variant="outline" size="sm">
                  Open Drawer
                </Button.Button>
              }
            />
            <Drawer.DrawerContent>
              <div className="mx-auto w-full max-w-sm">
                <Drawer.DrawerHeader>
                  <Drawer.DrawerTitle>Quick Actions</Drawer.DrawerTitle>
                  <Drawer.DrawerDescription>
                    Swipe down or click close to dismiss.
                  </Drawer.DrawerDescription>
                </Drawer.DrawerHeader>
                <Drawer.DrawerFooter>
                  <Drawer.DrawerClose
                    render={<Button.Button>Confirm</Button.Button>}
                  />
                </Drawer.DrawerFooter>
              </div>
            </Drawer.DrawerContent>
          </Drawer.Drawer>
        </Card.CardContent>
      </Card.Card>

      {/* Popovers, Tooltips, HoverCard, Menus & Toasts */}
      <Card.Card>
        <Card.CardHeader>
          <Card.CardTitle>Popovers, Menus & Toasts</Card.CardTitle>
          <Card.CardDescription>
            Floating surfaces and live notifications
          </Card.CardDescription>
        </Card.CardHeader>
        <Card.CardContent className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <Popover.Popover>
              <Popover.PopoverTrigger
                render={
                  <Button.Button variant="outline" size="sm">
                    Popover
                  </Button.Button>
                }
              />
              <Popover.PopoverContent>
                <Popover.PopoverHeader>
                  <Popover.PopoverTitle>Token Preview</Popover.PopoverTitle>
                  <Popover.PopoverDescription>
                    Active style: {styleName}
                  </Popover.PopoverDescription>
                </Popover.PopoverHeader>
              </Popover.PopoverContent>
            </Popover.Popover>

            <Tooltip.TooltipProvider>
              <Tooltip.Tooltip>
                <Tooltip.TooltipTrigger
                  render={
                    <Button.Button variant="outline" size="sm">
                      Tooltip
                    </Button.Button>
                  }
                />
                <Tooltip.TooltipContent>
                  <span>Styled with PolyCN {styleName}</span>
                </Tooltip.TooltipContent>
              </Tooltip.Tooltip>
            </Tooltip.TooltipProvider>

            <HoverCard.HoverCard>
              <HoverCard.HoverCardTrigger
                render={
                  <Button.Button variant="link" size="sm">
                    @polycn
                  </Button.Button>
                }
              />
              <HoverCard.HoverCardContent>
                <div className="flex gap-3">
                  <Avatar.Avatar>
                    <Avatar.AvatarFallback>PC</Avatar.AvatarFallback>
                  </Avatar.Avatar>
                  <div className="space-y-1">
                    <h4 className="text-xs font-semibold">@polycn</h4>
                    <p className="text-xs text-muted-foreground">
                      68 components × 5 interchangeable styles.
                    </p>
                  </div>
                </div>
              </HoverCard.HoverCardContent>
            </HoverCard.HoverCard>

            <DropdownMenu.DropdownMenu>
              <DropdownMenu.DropdownMenuTrigger
                render={
                  <Button.Button variant="outline" size="sm">
                    Dropdown
                  </Button.Button>
                }
              />
              <DropdownMenu.DropdownMenuContent>
                <DropdownMenu.DropdownMenuLabel>
                  Actions
                </DropdownMenu.DropdownMenuLabel>
                <DropdownMenu.DropdownMenuItem>
                  Duplicate
                  <DropdownMenu.DropdownMenuShortcut>
                    ⌘D
                  </DropdownMenu.DropdownMenuShortcut>
                </DropdownMenu.DropdownMenuItem>
                <DropdownMenu.DropdownMenuSeparator />
                <DropdownMenu.DropdownMenuItem variant="destructive">
                  Archive
                </DropdownMenu.DropdownMenuItem>
              </DropdownMenu.DropdownMenuContent>
            </DropdownMenu.DropdownMenu>

            <Toast.Toaster>
              <Button.Button
                variant="secondary"
                size="sm"
                onClick={() =>
                  Toast.toast.add({
                    title: `Base UI Toast (${styleName})`,
                    description: "Triggered inside /website showcase.",
                    type: "success",
                  })
                }
              >
                Base Toast
              </Button.Button>
            </Toast.Toaster>

            <div>
              <Sonner.Toaster id={`website-${styleName}`} />
              <Button.Button
                size="sm"
                onClick={() =>
                  Sonner.toast.success(`Sonner (${styleName})`, {
                    toasterId: `website-${styleName}`,
                    description: "Styled Sonner notification.",
                  })
                }
              >
                Sonner Toast
              </Button.Button>
            </div>
          </div>

          <ContextMenu.ContextMenu>
            <ContextMenu.ContextMenuTrigger className="flex h-16 w-full items-center justify-center rounded-lg border border-dashed border-border text-xs text-muted-foreground">
              Right-click anywhere in this box for Context Menu
            </ContextMenu.ContextMenuTrigger>
            <ContextMenu.ContextMenuContent>
              <ContextMenu.ContextMenuItem>
                Copy Link
                <ContextMenu.ContextMenuShortcut>⌘C</ContextMenu.ContextMenuShortcut>
              </ContextMenu.ContextMenuItem>
              <ContextMenu.ContextMenuItem variant="destructive">
                Delete
              </ContextMenu.ContextMenuItem>
            </ContextMenu.ContextMenuContent>
          </ContextMenu.ContextMenu>
        </Card.CardContent>
      </Card.Card>

      {/* Embedded Command Palette + Keyboard Shortcuts */}
      <Card.Card className="lg:col-span-2">
        <Card.CardHeader className="flex flex-row items-center justify-between">
          <div>
            <Card.CardTitle>Command Palette</Card.CardTitle>
            <Card.CardDescription>
              Searchable command menu powered by cmdk
            </Card.CardDescription>
          </div>
          <Kbd.KbdGroup>
            <Kbd.Kbd>⌘</Kbd.Kbd>
            <Kbd.Kbd>K</Kbd.Kbd>
          </Kbd.KbdGroup>
        </Card.CardHeader>
        <Card.CardContent>
          <Command.Command>
            <Command.CommandInput placeholder="Search commands or switch views..." />
            <Command.CommandList>
              <Command.CommandEmpty>No results found.</Command.CommandEmpty>
              <Command.CommandGroup heading="Workspace">
                <Command.CommandItem>
                  <Sparkles />
                  <span>Switch Design Style</span>
                  <Command.CommandShortcut>⌘S</Command.CommandShortcut>
                </Command.CommandItem>
                <Command.CommandItem>
                  <Settings />
                  <span>Open Workspace Settings</span>
                  <Command.CommandShortcut>⌘,</Command.CommandShortcut>
                </Command.CommandItem>
              </Command.CommandGroup>
            </Command.CommandList>
          </Command.Command>
        </Card.CardContent>
      </Card.Card>
    </div>
  )
}
