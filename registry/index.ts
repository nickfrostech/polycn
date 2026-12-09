import type {
  ComponentRecipe,
  ComponentSchema,
  DesignStyle,
  DesignTokens,
  SlotRecipe,
  VariantRecipe,
} from "./types"

import { buttonSchema } from "./components/button/schema"
import { renderButtonTemplate } from "./components/button/template"
import { cardSchema } from "./components/card/schema"
import { renderCardTemplate } from "./components/card/template"
import { inputSchema } from "./components/input/schema"
import { renderInputTemplate } from "./components/input/template"
import { badgeSchema } from "./components/badge/schema"
import { renderBadgeTemplate } from "./components/badge/template"
import { textareaSchema } from "./components/textarea/schema"
import { renderTextareaTemplate } from "./components/textarea/template"
import { labelSchema } from "./components/label/schema"
import { renderLabelTemplate } from "./components/label/template"
import { separatorSchema } from "./components/separator/schema"
import { renderSeparatorTemplate } from "./components/separator/template"
import { avatarSchema } from "./components/avatar/schema"
import { renderAvatarTemplate } from "./components/avatar/template"
import { alertSchema } from "./components/alert/schema"
import { renderAlertTemplate } from "./components/alert/template"
import { progressSchema } from "./components/progress/schema"
import { renderProgressTemplate } from "./components/progress/template"
import { skeletonSchema } from "./components/skeleton/schema"
import { renderSkeletonTemplate } from "./components/skeleton/template"
import { spinnerSchema } from "./components/spinner/schema"
import { renderSpinnerTemplate } from "./components/spinner/template"
import { kbdSchema } from "./components/kbd/schema"
import { renderKbdTemplate } from "./components/kbd/template"
import { emptySchema } from "./components/empty/schema"
import { renderEmptyTemplate } from "./components/empty/template"
import { checkboxSchema } from "./components/checkbox/schema"
import { renderCheckboxTemplate } from "./components/checkbox/template"
import { switchSchema } from "./components/switch/schema"
import { renderSwitchTemplate } from "./components/switch/template"
import { radioGroupSchema } from "./components/radio-group/schema"
import { renderRadioGroupTemplate } from "./components/radio-group/template"
import { sliderSchema } from "./components/slider/schema"
import { renderSliderTemplate } from "./components/slider/template"
import { toggleSchema } from "./components/toggle/schema"
import { renderToggleTemplate } from "./components/toggle/template"
import { toggleGroupSchema } from "./components/toggle-group/schema"
import { renderToggleGroupTemplate } from "./components/toggle-group/template"
import { tabsSchema } from "./components/tabs/schema"
import { renderTabsTemplate } from "./components/tabs/template"
import { accordionSchema } from "./components/accordion/schema"
import { renderAccordionTemplate } from "./components/accordion/template"
import { collapsibleSchema } from "./components/collapsible/schema"
import { renderCollapsibleTemplate } from "./components/collapsible/template"
import { breadcrumbSchema } from "./components/breadcrumb/schema"
import { renderBreadcrumbTemplate } from "./components/breadcrumb/template"
import { dialogSchema } from "./components/dialog/schema"
import { renderDialogTemplate } from "./components/dialog/template"
import { alertDialogSchema } from "./components/alert-dialog/schema"
import { renderAlertDialogTemplate } from "./components/alert-dialog/template"
import { sheetSchema } from "./components/sheet/schema"
import { renderSheetTemplate } from "./components/sheet/template"
import { drawerSchema } from "./components/drawer/schema"
import { renderDrawerTemplate } from "./components/drawer/template"
import { popoverSchema } from "./components/popover/schema"
import { renderPopoverTemplate } from "./components/popover/template"
import { tooltipSchema } from "./components/tooltip/schema"
import { renderTooltipTemplate } from "./components/tooltip/template"
import { hoverCardSchema } from "./components/hover-card/schema"
import { renderHoverCardTemplate } from "./components/hover-card/template"
import { dropdownMenuSchema } from "./components/dropdown-menu/schema"
import { renderDropdownMenuTemplate } from "./components/dropdown-menu/template"
import { contextMenuSchema } from "./components/context-menu/schema"
import { renderContextMenuTemplate } from "./components/context-menu/template"
import { selectSchema } from "./components/select/schema"
import { renderSelectTemplate } from "./components/select/template"
import { fieldSchema } from "./components/field/schema"
import { renderFieldTemplate } from "./components/field/template"
import { inputGroupSchema } from "./components/input-group/schema"
import { renderInputGroupTemplate } from "./components/input-group/template"
import { buttonGroupSchema } from "./components/button-group/schema"
import { renderButtonGroupTemplate } from "./components/button-group/template"
import { nativeSelectSchema } from "./components/native-select/schema"
import { renderNativeSelectTemplate } from "./components/native-select/template"
import { inputOtpSchema } from "./components/input-otp/schema"
import { renderInputOtpTemplate } from "./components/input-otp/template"
import { itemSchema } from "./components/item/schema"
import { renderItemTemplate } from "./components/item/template"
import { tableSchema } from "./components/table/schema"
import { renderTableTemplate } from "./components/table/template"
import { paginationSchema } from "./components/pagination/schema"
import { renderPaginationTemplate } from "./components/pagination/template"
import { scrollAreaSchema } from "./components/scroll-area/schema"
import { renderScrollAreaTemplate } from "./components/scroll-area/template"
import { aspectRatioSchema } from "./components/aspect-ratio/schema"
import { renderAspectRatioTemplate } from "./components/aspect-ratio/template"
import { menubarSchema } from "./components/menubar/schema"
import { renderMenubarTemplate } from "./components/menubar/template"
import { navigationMenuSchema } from "./components/navigation-menu/schema"
import { renderNavigationMenuTemplate } from "./components/navigation-menu/template"
import { typographySchema } from "./components/typography/schema"
import { renderTypographyTemplate } from "./components/typography/template"
import { toastSchema } from "./components/toast/schema"
import { renderToastTemplate } from "./components/toast/template"
import { resizableSchema } from "./components/resizable/schema"
import { renderResizableTemplate } from "./components/resizable/template"
import { sidebarSchema } from "./components/sidebar/schema"
import { renderSidebarTemplate } from "./components/sidebar/template"
import { calendarSchema } from "./components/calendar/schema"
import { renderCalendarTemplate } from "./components/calendar/template"
import { datePickerSchema } from "./components/date-picker/schema"
import { renderDatePickerTemplate } from "./components/date-picker/template"
import { comboboxSchema } from "./components/combobox/schema"
import { renderComboboxTemplate } from "./components/combobox/template"
import { commandSchema } from "./components/command/schema"
import { renderCommandTemplate } from "./components/command/template"
import { dataTableSchema } from "./components/data-table/schema"
import { renderDataTableTemplate } from "./components/data-table/template"
import { carouselSchema } from "./components/carousel/schema"
import { renderCarouselTemplate } from "./components/carousel/template"
import { chartSchema } from "./components/chart/schema"
import { renderChartTemplate } from "./components/chart/template"
import { directionSchema } from "./components/direction/schema"
import { renderDirectionTemplate } from "./components/direction/template"
import { codeBlockSchema } from "./components/code-block/schema"
import { renderCodeBlockTemplate } from "./components/code-block/template"
import { messageSchema } from "./components/message/schema"
import { renderMessageTemplate } from "./components/message/template"
import { messageScrollerSchema } from "./components/message-scroller/schema"
import { renderMessageScrollerTemplate } from "./components/message-scroller/template"
import { bubbleSchema } from "./components/bubble/schema"
import { renderBubbleTemplate } from "./components/bubble/template"
import { attachmentSchema } from "./components/attachment/schema"
import { renderAttachmentTemplate } from "./components/attachment/template"
import { traceSchema } from "./components/trace/schema"
import { renderTraceTemplate } from "./components/trace/template"
import { markerSchema } from "./components/marker/schema"
import { renderMarkerTemplate } from "./components/marker/template"
import { questionnaireSchema } from "./components/questionnaire/schema"
import { renderQuestionnaireTemplate } from "./components/questionnaire/template"
import { formSchema } from "./components/form/schema"
import { renderFormTemplate } from "./components/form/template"
import { sonnerSchema } from "./components/sonner/schema"
import { renderSonnerTemplate } from "./components/sonner/template"

import { defaultTokens } from "./designs/default/tokens"
import { defaultButtonRecipe } from "./designs/default/button"
import { defaultCardRecipe } from "./designs/default/card"
import { defaultInputRecipe } from "./designs/default/input"
import { defaultBadgeRecipe } from "./designs/default/badge"
import { defaultTextareaRecipe } from "./designs/default/textarea"
import { defaultLabelRecipe } from "./designs/default/label"
import { defaultSeparatorRecipe } from "./designs/default/separator"
import { defaultAvatarRecipe } from "./designs/default/avatar"
import { defaultAlertRecipe } from "./designs/default/alert"
import { defaultProgressRecipe } from "./designs/default/progress"
import { defaultSkeletonRecipe } from "./designs/default/skeleton"
import { defaultSpinnerRecipe } from "./designs/default/spinner"
import { defaultKbdRecipe } from "./designs/default/kbd"
import { defaultEmptyRecipe } from "./designs/default/empty"
import { defaultCheckboxRecipe } from "./designs/default/checkbox"
import { defaultSwitchRecipe } from "./designs/default/switch"
import { defaultRadioGroupRecipe } from "./designs/default/radio-group"
import { defaultSliderRecipe } from "./designs/default/slider"
import { defaultToggleRecipe } from "./designs/default/toggle"
import { defaultToggleGroupRecipe } from "./designs/default/toggle-group"
import { defaultTabsRecipe } from "./designs/default/tabs"
import { defaultAccordionRecipe } from "./designs/default/accordion"
import { defaultCollapsibleRecipe } from "./designs/default/collapsible"
import { defaultBreadcrumbRecipe } from "./designs/default/breadcrumb"
import { defaultDialogRecipe } from "./designs/default/dialog"
import { defaultAlertDialogRecipe } from "./designs/default/alert-dialog"
import { defaultSheetRecipe } from "./designs/default/sheet"
import { defaultDrawerRecipe } from "./designs/default/drawer"
import { defaultPopoverRecipe } from "./designs/default/popover"
import { defaultTooltipRecipe } from "./designs/default/tooltip"
import { defaultHoverCardRecipe } from "./designs/default/hover-card"
import { defaultDropdownMenuRecipe } from "./designs/default/dropdown-menu"
import { defaultContextMenuRecipe } from "./designs/default/context-menu"
import { defaultSelectRecipe } from "./designs/default/select"
import { defaultFieldRecipe } from "./designs/default/field"
import { defaultInputGroupRecipe } from "./designs/default/input-group"
import { defaultButtonGroupRecipe } from "./designs/default/button-group"
import { defaultNativeSelectRecipe } from "./designs/default/native-select"
import { defaultInputOtpRecipe } from "./designs/default/input-otp"
import { defaultItemRecipe } from "./designs/default/item"
import { defaultTableRecipe } from "./designs/default/table"
import { defaultPaginationRecipe } from "./designs/default/pagination"
import { defaultScrollAreaRecipe } from "./designs/default/scroll-area"
import { defaultAspectRatioRecipe } from "./designs/default/aspect-ratio"
import { defaultMenubarRecipe } from "./designs/default/menubar"
import { defaultNavigationMenuRecipe } from "./designs/default/navigation-menu"
import { defaultTypographyRecipe } from "./designs/default/typography"
import { defaultToastRecipe } from "./designs/default/toast"
import { defaultResizableRecipe } from "./designs/default/resizable"
import { defaultSidebarRecipe } from "./designs/default/sidebar"
import { defaultCalendarRecipe } from "./designs/default/calendar"
import { defaultDatePickerRecipe } from "./designs/default/date-picker"
import { defaultComboboxRecipe } from "./designs/default/combobox"
import { defaultCommandRecipe } from "./designs/default/command"
import { defaultDataTableRecipe } from "./designs/default/data-table"
import { defaultCarouselRecipe } from "./designs/default/carousel"
import { defaultChartRecipe } from "./designs/default/chart"
import { defaultDirectionRecipe } from "./designs/default/direction"
import { defaultCodeBlockRecipe } from "./designs/default/code-block"
import { defaultMessageRecipe } from "./designs/default/message"
import { defaultMessageScrollerRecipe } from "./designs/default/message-scroller"
import { defaultBubbleRecipe } from "./designs/default/bubble"
import { defaultAttachmentRecipe } from "./designs/default/attachment"
import { defaultTraceRecipe } from "./designs/default/trace"
import { defaultMarkerRecipe } from "./designs/default/marker"
import { defaultQuestionnaireRecipe } from "./designs/default/questionnaire"
import { defaultFormRecipe } from "./designs/default/form"
import { defaultSonnerRecipe } from "./designs/default/sonner"

import { frostedTokens } from "./designs/frosted/tokens"
import { frostedButtonRecipe } from "./designs/frosted/button"
import { frostedCardRecipe } from "./designs/frosted/card"
import { frostedInputRecipe } from "./designs/frosted/input"
import { frostedBadgeRecipe } from "./designs/frosted/badge"
import { frostedTextareaRecipe } from "./designs/frosted/textarea"
import { frostedLabelRecipe } from "./designs/frosted/label"
import { frostedSeparatorRecipe } from "./designs/frosted/separator"
import { frostedAvatarRecipe } from "./designs/frosted/avatar"
import { frostedAlertRecipe } from "./designs/frosted/alert"
import { frostedProgressRecipe } from "./designs/frosted/progress"
import { frostedSkeletonRecipe } from "./designs/frosted/skeleton"
import { frostedSpinnerRecipe } from "./designs/frosted/spinner"
import { frostedKbdRecipe } from "./designs/frosted/kbd"
import { frostedEmptyRecipe } from "./designs/frosted/empty"
import { frostedCheckboxRecipe } from "./designs/frosted/checkbox"
import { frostedSwitchRecipe } from "./designs/frosted/switch"
import { frostedRadioGroupRecipe } from "./designs/frosted/radio-group"
import { frostedSliderRecipe } from "./designs/frosted/slider"
import { frostedToggleRecipe } from "./designs/frosted/toggle"
import { frostedToggleGroupRecipe } from "./designs/frosted/toggle-group"
import { frostedTabsRecipe } from "./designs/frosted/tabs"
import { frostedAccordionRecipe } from "./designs/frosted/accordion"
import { frostedCollapsibleRecipe } from "./designs/frosted/collapsible"
import { frostedBreadcrumbRecipe } from "./designs/frosted/breadcrumb"
import { frostedDialogRecipe } from "./designs/frosted/dialog"
import { frostedAlertDialogRecipe } from "./designs/frosted/alert-dialog"
import { frostedSheetRecipe } from "./designs/frosted/sheet"
import { frostedDrawerRecipe } from "./designs/frosted/drawer"
import { frostedPopoverRecipe } from "./designs/frosted/popover"
import { frostedTooltipRecipe } from "./designs/frosted/tooltip"
import { frostedHoverCardRecipe } from "./designs/frosted/hover-card"
import { frostedDropdownMenuRecipe } from "./designs/frosted/dropdown-menu"
import { frostedContextMenuRecipe } from "./designs/frosted/context-menu"
import { frostedSelectRecipe } from "./designs/frosted/select"
import { frostedFieldRecipe } from "./designs/frosted/field"
import { frostedInputGroupRecipe } from "./designs/frosted/input-group"
import { frostedButtonGroupRecipe } from "./designs/frosted/button-group"
import { frostedNativeSelectRecipe } from "./designs/frosted/native-select"
import { frostedInputOtpRecipe } from "./designs/frosted/input-otp"
import { frostedItemRecipe } from "./designs/frosted/item"
import { frostedTableRecipe } from "./designs/frosted/table"
import { frostedPaginationRecipe } from "./designs/frosted/pagination"
import { frostedScrollAreaRecipe } from "./designs/frosted/scroll-area"
import { frostedAspectRatioRecipe } from "./designs/frosted/aspect-ratio"
import { frostedMenubarRecipe } from "./designs/frosted/menubar"
import { frostedNavigationMenuRecipe } from "./designs/frosted/navigation-menu"
import { frostedTypographyRecipe } from "./designs/frosted/typography"
import { frostedToastRecipe } from "./designs/frosted/toast"
import { frostedResizableRecipe } from "./designs/frosted/resizable"
import { frostedSidebarRecipe } from "./designs/frosted/sidebar"
import { frostedCalendarRecipe } from "./designs/frosted/calendar"
import { frostedDatePickerRecipe } from "./designs/frosted/date-picker"
import { frostedComboboxRecipe } from "./designs/frosted/combobox"
import { frostedCommandRecipe } from "./designs/frosted/command"
import { frostedDataTableRecipe } from "./designs/frosted/data-table"
import { frostedCarouselRecipe } from "./designs/frosted/carousel"
import { frostedChartRecipe } from "./designs/frosted/chart"
import { frostedDirectionRecipe } from "./designs/frosted/direction"
import { frostedCodeBlockRecipe } from "./designs/frosted/code-block"
import { frostedMessageRecipe } from "./designs/frosted/message"
import { frostedMessageScrollerRecipe } from "./designs/frosted/message-scroller"
import { frostedBubbleRecipe } from "./designs/frosted/bubble"
import { frostedAttachmentRecipe } from "./designs/frosted/attachment"
import { frostedTraceRecipe } from "./designs/frosted/trace"
import { frostedMarkerRecipe } from "./designs/frosted/marker"
import { frostedQuestionnaireRecipe } from "./designs/frosted/questionnaire"
import { frostedFormRecipe } from "./designs/frosted/form"
import { frostedSonnerRecipe } from "./designs/frosted/sonner"

import { crystalTokens } from "./designs/crystal/tokens"
import { crystalButtonRecipe } from "./designs/crystal/button"
import { crystalCardRecipe } from "./designs/crystal/card"
import { crystalInputRecipe } from "./designs/crystal/input"
import { crystalBadgeRecipe } from "./designs/crystal/badge"
import { crystalTextareaRecipe } from "./designs/crystal/textarea"
import { crystalLabelRecipe } from "./designs/crystal/label"
import { crystalSeparatorRecipe } from "./designs/crystal/separator"
import { crystalAvatarRecipe } from "./designs/crystal/avatar"
import { crystalAlertRecipe } from "./designs/crystal/alert"
import { crystalProgressRecipe } from "./designs/crystal/progress"
import { crystalSkeletonRecipe } from "./designs/crystal/skeleton"
import { crystalSpinnerRecipe } from "./designs/crystal/spinner"
import { crystalKbdRecipe } from "./designs/crystal/kbd"
import { crystalEmptyRecipe } from "./designs/crystal/empty"
import { crystalCheckboxRecipe } from "./designs/crystal/checkbox"
import { crystalSwitchRecipe } from "./designs/crystal/switch"
import { crystalRadioGroupRecipe } from "./designs/crystal/radio-group"
import { crystalSliderRecipe } from "./designs/crystal/slider"
import { crystalToggleRecipe } from "./designs/crystal/toggle"
import { crystalToggleGroupRecipe } from "./designs/crystal/toggle-group"
import { crystalTabsRecipe } from "./designs/crystal/tabs"
import { crystalAccordionRecipe } from "./designs/crystal/accordion"
import { crystalCollapsibleRecipe } from "./designs/crystal/collapsible"
import { crystalBreadcrumbRecipe } from "./designs/crystal/breadcrumb"
import { crystalDialogRecipe } from "./designs/crystal/dialog"
import { crystalAlertDialogRecipe } from "./designs/crystal/alert-dialog"
import { crystalSheetRecipe } from "./designs/crystal/sheet"
import { crystalDrawerRecipe } from "./designs/crystal/drawer"
import { crystalPopoverRecipe } from "./designs/crystal/popover"
import { crystalTooltipRecipe } from "./designs/crystal/tooltip"
import { crystalHoverCardRecipe } from "./designs/crystal/hover-card"
import { crystalDropdownMenuRecipe } from "./designs/crystal/dropdown-menu"
import { crystalContextMenuRecipe } from "./designs/crystal/context-menu"
import { crystalSelectRecipe } from "./designs/crystal/select"
import { crystalFieldRecipe } from "./designs/crystal/field"
import { crystalInputGroupRecipe } from "./designs/crystal/input-group"
import { crystalButtonGroupRecipe } from "./designs/crystal/button-group"
import { crystalNativeSelectRecipe } from "./designs/crystal/native-select"
import { crystalInputOtpRecipe } from "./designs/crystal/input-otp"
import { crystalItemRecipe } from "./designs/crystal/item"
import { crystalTableRecipe } from "./designs/crystal/table"
import { crystalPaginationRecipe } from "./designs/crystal/pagination"
import { crystalScrollAreaRecipe } from "./designs/crystal/scroll-area"
import { crystalAspectRatioRecipe } from "./designs/crystal/aspect-ratio"
import { crystalMenubarRecipe } from "./designs/crystal/menubar"
import { crystalNavigationMenuRecipe } from "./designs/crystal/navigation-menu"
import { crystalTypographyRecipe } from "./designs/crystal/typography"
import { crystalToastRecipe } from "./designs/crystal/toast"
import { crystalResizableRecipe } from "./designs/crystal/resizable"
import { crystalSidebarRecipe } from "./designs/crystal/sidebar"
import { crystalCalendarRecipe } from "./designs/crystal/calendar"
import { crystalDatePickerRecipe } from "./designs/crystal/date-picker"
import { crystalComboboxRecipe } from "./designs/crystal/combobox"
import { crystalCommandRecipe } from "./designs/crystal/command"
import { crystalDataTableRecipe } from "./designs/crystal/data-table"
import { crystalCarouselRecipe } from "./designs/crystal/carousel"
import { crystalChartRecipe } from "./designs/crystal/chart"
import { crystalDirectionRecipe } from "./designs/crystal/direction"
import { crystalCodeBlockRecipe } from "./designs/crystal/code-block"
import { crystalMessageRecipe } from "./designs/crystal/message"
import { crystalMessageScrollerRecipe } from "./designs/crystal/message-scroller"
import { crystalBubbleRecipe } from "./designs/crystal/bubble"
import { crystalAttachmentRecipe } from "./designs/crystal/attachment"
import { crystalTraceRecipe } from "./designs/crystal/trace"
import { crystalMarkerRecipe } from "./designs/crystal/marker"
import { crystalQuestionnaireRecipe } from "./designs/crystal/questionnaire"
import { crystalFormRecipe } from "./designs/crystal/form"
import { crystalSonnerRecipe } from "./designs/crystal/sonner"

import { brutalTokens } from "./designs/brutal/tokens"
import { brutalButtonRecipe } from "./designs/brutal/button"
import { brutalCardRecipe } from "./designs/brutal/card"
import { brutalInputRecipe } from "./designs/brutal/input"
import { brutalBadgeRecipe } from "./designs/brutal/badge"
import { brutalTextareaRecipe } from "./designs/brutal/textarea"
import { brutalLabelRecipe } from "./designs/brutal/label"
import { brutalSeparatorRecipe } from "./designs/brutal/separator"
import { brutalAvatarRecipe } from "./designs/brutal/avatar"
import { brutalAlertRecipe } from "./designs/brutal/alert"
import { brutalProgressRecipe } from "./designs/brutal/progress"
import { brutalSkeletonRecipe } from "./designs/brutal/skeleton"
import { brutalSpinnerRecipe } from "./designs/brutal/spinner"
import { brutalKbdRecipe } from "./designs/brutal/kbd"
import { brutalEmptyRecipe } from "./designs/brutal/empty"
import { brutalCheckboxRecipe } from "./designs/brutal/checkbox"
import { brutalSwitchRecipe } from "./designs/brutal/switch"
import { brutalRadioGroupRecipe } from "./designs/brutal/radio-group"
import { brutalSliderRecipe } from "./designs/brutal/slider"
import { brutalToggleRecipe } from "./designs/brutal/toggle"
import { brutalToggleGroupRecipe } from "./designs/brutal/toggle-group"
import { brutalTabsRecipe } from "./designs/brutal/tabs"
import { brutalAccordionRecipe } from "./designs/brutal/accordion"
import { brutalCollapsibleRecipe } from "./designs/brutal/collapsible"
import { brutalBreadcrumbRecipe } from "./designs/brutal/breadcrumb"
import { brutalDialogRecipe } from "./designs/brutal/dialog"
import { brutalAlertDialogRecipe } from "./designs/brutal/alert-dialog"
import { brutalSheetRecipe } from "./designs/brutal/sheet"
import { brutalDrawerRecipe } from "./designs/brutal/drawer"
import { brutalPopoverRecipe } from "./designs/brutal/popover"
import { brutalTooltipRecipe } from "./designs/brutal/tooltip"
import { brutalHoverCardRecipe } from "./designs/brutal/hover-card"
import { brutalDropdownMenuRecipe } from "./designs/brutal/dropdown-menu"
import { brutalContextMenuRecipe } from "./designs/brutal/context-menu"
import { brutalSelectRecipe } from "./designs/brutal/select"
import { brutalFieldRecipe } from "./designs/brutal/field"
import { brutalInputGroupRecipe } from "./designs/brutal/input-group"
import { brutalButtonGroupRecipe } from "./designs/brutal/button-group"
import { brutalNativeSelectRecipe } from "./designs/brutal/native-select"
import { brutalInputOtpRecipe } from "./designs/brutal/input-otp"
import { brutalItemRecipe } from "./designs/brutal/item"
import { brutalTableRecipe } from "./designs/brutal/table"
import { brutalPaginationRecipe } from "./designs/brutal/pagination"
import { brutalScrollAreaRecipe } from "./designs/brutal/scroll-area"
import { brutalAspectRatioRecipe } from "./designs/brutal/aspect-ratio"
import { brutalMenubarRecipe } from "./designs/brutal/menubar"
import { brutalNavigationMenuRecipe } from "./designs/brutal/navigation-menu"
import { brutalTypographyRecipe } from "./designs/brutal/typography"
import { brutalToastRecipe } from "./designs/brutal/toast"
import { brutalResizableRecipe } from "./designs/brutal/resizable"
import { brutalSidebarRecipe } from "./designs/brutal/sidebar"
import { brutalCalendarRecipe } from "./designs/brutal/calendar"
import { brutalDatePickerRecipe } from "./designs/brutal/date-picker"
import { brutalComboboxRecipe } from "./designs/brutal/combobox"
import { brutalCommandRecipe } from "./designs/brutal/command"
import { brutalDataTableRecipe } from "./designs/brutal/data-table"
import { brutalCarouselRecipe } from "./designs/brutal/carousel"
import { brutalChartRecipe } from "./designs/brutal/chart"
import { brutalDirectionRecipe } from "./designs/brutal/direction"
import { brutalCodeBlockRecipe } from "./designs/brutal/code-block"
import { brutalMessageRecipe } from "./designs/brutal/message"
import { brutalMessageScrollerRecipe } from "./designs/brutal/message-scroller"
import { brutalBubbleRecipe } from "./designs/brutal/bubble"
import { brutalAttachmentRecipe } from "./designs/brutal/attachment"
import { brutalTraceRecipe } from "./designs/brutal/trace"
import { brutalMarkerRecipe } from "./designs/brutal/marker"
import { brutalQuestionnaireRecipe } from "./designs/brutal/questionnaire"
import { brutalFormRecipe } from "./designs/brutal/form"
import { brutalSonnerRecipe } from "./designs/brutal/sonner"

import { vanguardTokens } from "./designs/vanguard/tokens"
import { vanguardButtonRecipe } from "./designs/vanguard/button"
import { vanguardCardRecipe } from "./designs/vanguard/card"
import { vanguardInputRecipe } from "./designs/vanguard/input"
import { vanguardBadgeRecipe } from "./designs/vanguard/badge"
import { vanguardTextareaRecipe } from "./designs/vanguard/textarea"
import { vanguardLabelRecipe } from "./designs/vanguard/label"
import { vanguardSeparatorRecipe } from "./designs/vanguard/separator"
import { vanguardAvatarRecipe } from "./designs/vanguard/avatar"
import { vanguardAlertRecipe } from "./designs/vanguard/alert"
import { vanguardProgressRecipe } from "./designs/vanguard/progress"
import { vanguardSkeletonRecipe } from "./designs/vanguard/skeleton"
import { vanguardSpinnerRecipe } from "./designs/vanguard/spinner"
import { vanguardKbdRecipe } from "./designs/vanguard/kbd"
import { vanguardEmptyRecipe } from "./designs/vanguard/empty"
import { vanguardCheckboxRecipe } from "./designs/vanguard/checkbox"
import { vanguardSwitchRecipe } from "./designs/vanguard/switch"
import { vanguardRadioGroupRecipe } from "./designs/vanguard/radio-group"
import { vanguardSliderRecipe } from "./designs/vanguard/slider"
import { vanguardToggleRecipe } from "./designs/vanguard/toggle"
import { vanguardToggleGroupRecipe } from "./designs/vanguard/toggle-group"
import { vanguardTabsRecipe } from "./designs/vanguard/tabs"
import { vanguardAccordionRecipe } from "./designs/vanguard/accordion"
import { vanguardCollapsibleRecipe } from "./designs/vanguard/collapsible"
import { vanguardBreadcrumbRecipe } from "./designs/vanguard/breadcrumb"
import { vanguardDialogRecipe } from "./designs/vanguard/dialog"
import { vanguardAlertDialogRecipe } from "./designs/vanguard/alert-dialog"
import { vanguardSheetRecipe } from "./designs/vanguard/sheet"
import { vanguardDrawerRecipe } from "./designs/vanguard/drawer"
import { vanguardPopoverRecipe } from "./designs/vanguard/popover"
import { vanguardTooltipRecipe } from "./designs/vanguard/tooltip"
import { vanguardHoverCardRecipe } from "./designs/vanguard/hover-card"
import { vanguardDropdownMenuRecipe } from "./designs/vanguard/dropdown-menu"
import { vanguardContextMenuRecipe } from "./designs/vanguard/context-menu"
import { vanguardSelectRecipe } from "./designs/vanguard/select"
import { vanguardFieldRecipe } from "./designs/vanguard/field"
import { vanguardInputGroupRecipe } from "./designs/vanguard/input-group"
import { vanguardButtonGroupRecipe } from "./designs/vanguard/button-group"
import { vanguardNativeSelectRecipe } from "./designs/vanguard/native-select"
import { vanguardInputOtpRecipe } from "./designs/vanguard/input-otp"
import { vanguardItemRecipe } from "./designs/vanguard/item"
import { vanguardTableRecipe } from "./designs/vanguard/table"
import { vanguardPaginationRecipe } from "./designs/vanguard/pagination"
import { vanguardScrollAreaRecipe } from "./designs/vanguard/scroll-area"
import { vanguardAspectRatioRecipe } from "./designs/vanguard/aspect-ratio"
import { vanguardMenubarRecipe } from "./designs/vanguard/menubar"
import { vanguardNavigationMenuRecipe } from "./designs/vanguard/navigation-menu"
import { vanguardTypographyRecipe } from "./designs/vanguard/typography"
import { vanguardToastRecipe } from "./designs/vanguard/toast"
import { vanguardResizableRecipe } from "./designs/vanguard/resizable"
import { vanguardSidebarRecipe } from "./designs/vanguard/sidebar"
import { vanguardCalendarRecipe } from "./designs/vanguard/calendar"
import { vanguardDatePickerRecipe } from "./designs/vanguard/date-picker"
import { vanguardComboboxRecipe } from "./designs/vanguard/combobox"
import { vanguardCommandRecipe } from "./designs/vanguard/command"
import { vanguardDataTableRecipe } from "./designs/vanguard/data-table"
import { vanguardCarouselRecipe } from "./designs/vanguard/carousel"
import { vanguardChartRecipe } from "./designs/vanguard/chart"
import { vanguardDirectionRecipe } from "./designs/vanguard/direction"
import { vanguardCodeBlockRecipe } from "./designs/vanguard/code-block"
import { vanguardMessageRecipe } from "./designs/vanguard/message"
import { vanguardMessageScrollerRecipe } from "./designs/vanguard/message-scroller"
import { vanguardBubbleRecipe } from "./designs/vanguard/bubble"
import { vanguardAttachmentRecipe } from "./designs/vanguard/attachment"
import { vanguardTraceRecipe } from "./designs/vanguard/trace"
import { vanguardMarkerRecipe } from "./designs/vanguard/marker"
import { vanguardQuestionnaireRecipe } from "./designs/vanguard/questionnaire"
import { vanguardFormRecipe } from "./designs/vanguard/form"
import { vanguardSonnerRecipe } from "./designs/vanguard/sonner"

export interface RegisteredComponent {
  schema: ComponentSchema
  render: (recipe: ComponentRecipe) => string
}

export const COMPONENTS: Record<string, RegisteredComponent> = {
  button: {
    schema: buttonSchema,
    render: (recipe) => renderButtonTemplate(recipe as VariantRecipe),
  },
  card: {
    schema: cardSchema,
    render: (recipe) => renderCardTemplate(recipe as SlotRecipe),
  },
  input: {
    schema: inputSchema,
    render: (recipe) => renderInputTemplate(recipe as SlotRecipe),
  },
  badge: {
    schema: badgeSchema,
    render: (recipe) => renderBadgeTemplate(recipe as VariantRecipe),
  },
  textarea: {
    schema: textareaSchema,
    render: (recipe) => renderTextareaTemplate(recipe as SlotRecipe),
  },
  label: {
    schema: labelSchema,
    render: (recipe) => renderLabelTemplate(recipe as SlotRecipe),
  },
  separator: {
    schema: separatorSchema,
    render: (recipe) => renderSeparatorTemplate(recipe as SlotRecipe),
  },
  avatar: {
    schema: avatarSchema,
    render: (recipe) => renderAvatarTemplate(recipe as SlotRecipe),
  },
  alert: {
    schema: alertSchema,
    render: (recipe) => renderAlertTemplate(recipe as SlotRecipe),
  },
  progress: {
    schema: progressSchema,
    render: (recipe) => renderProgressTemplate(recipe as SlotRecipe),
  },
  skeleton: {
    schema: skeletonSchema,
    render: (recipe) => renderSkeletonTemplate(recipe as SlotRecipe),
  },
  spinner: {
    schema: spinnerSchema,
    render: (recipe) => renderSpinnerTemplate(recipe as SlotRecipe),
  },
  kbd: {
    schema: kbdSchema,
    render: (recipe) => renderKbdTemplate(recipe as SlotRecipe),
  },
  empty: {
    schema: emptySchema,
    render: (recipe) => renderEmptyTemplate(recipe as SlotRecipe),
  },
  checkbox: {
    schema: checkboxSchema,
    render: (recipe) => renderCheckboxTemplate(recipe as SlotRecipe),
  },
  switch: {
    schema: switchSchema,
    render: (recipe) => renderSwitchTemplate(recipe as SlotRecipe),
  },
  "radio-group": {
    schema: radioGroupSchema,
    render: (recipe) => renderRadioGroupTemplate(recipe as SlotRecipe),
  },
  slider: {
    schema: sliderSchema,
    render: (recipe) => renderSliderTemplate(recipe as SlotRecipe),
  },
  toggle: {
    schema: toggleSchema,
    render: (recipe) => renderToggleTemplate(recipe as VariantRecipe),
  },
  "toggle-group": {
    schema: toggleGroupSchema,
    render: (recipe) => renderToggleGroupTemplate(recipe as SlotRecipe),
  },
  tabs: {
    schema: tabsSchema,
    render: (recipe) => renderTabsTemplate(recipe as SlotRecipe),
  },
  accordion: {
    schema: accordionSchema,
    render: (recipe) => renderAccordionTemplate(recipe as SlotRecipe),
  },
  collapsible: {
    schema: collapsibleSchema,
    render: (recipe) => renderCollapsibleTemplate(recipe as SlotRecipe),
  },
  breadcrumb: {
    schema: breadcrumbSchema,
    render: (recipe) => renderBreadcrumbTemplate(recipe as SlotRecipe),
  },
  dialog: {
    schema: dialogSchema,
    render: (recipe) => renderDialogTemplate(recipe as SlotRecipe),
  },
  "alert-dialog": {
    schema: alertDialogSchema,
    render: (recipe) => renderAlertDialogTemplate(recipe as SlotRecipe),
  },
  sheet: {
    schema: sheetSchema,
    render: (recipe) => renderSheetTemplate(recipe as SlotRecipe),
  },
  drawer: {
    schema: drawerSchema,
    render: (recipe) => renderDrawerTemplate(recipe as SlotRecipe),
  },
  popover: {
    schema: popoverSchema,
    render: (recipe) => renderPopoverTemplate(recipe as SlotRecipe),
  },
  tooltip: {
    schema: tooltipSchema,
    render: (recipe) => renderTooltipTemplate(recipe as SlotRecipe),
  },
  "hover-card": {
    schema: hoverCardSchema,
    render: (recipe) => renderHoverCardTemplate(recipe as SlotRecipe),
  },
  "dropdown-menu": {
    schema: dropdownMenuSchema,
    render: (recipe) => renderDropdownMenuTemplate(recipe as SlotRecipe),
  },
  "context-menu": {
    schema: contextMenuSchema,
    render: (recipe) => renderContextMenuTemplate(recipe as SlotRecipe),
  },
  select: {
    schema: selectSchema,
    render: (recipe) => renderSelectTemplate(recipe as SlotRecipe),
  },
  field: {
    schema: fieldSchema,
    render: (recipe) => renderFieldTemplate(recipe as SlotRecipe),
  },
  "input-group": {
    schema: inputGroupSchema,
    render: (recipe) => renderInputGroupTemplate(recipe as SlotRecipe),
  },
  "button-group": {
    schema: buttonGroupSchema,
    render: (recipe) => renderButtonGroupTemplate(recipe as SlotRecipe),
  },
  "native-select": {
    schema: nativeSelectSchema,
    render: (recipe) => renderNativeSelectTemplate(recipe as SlotRecipe),
  },
  "input-otp": {
    schema: inputOtpSchema,
    render: (recipe) => renderInputOtpTemplate(recipe as SlotRecipe),
  },
  item: {
    schema: itemSchema,
    render: (recipe) => renderItemTemplate(recipe as SlotRecipe),
  },
  table: {
    schema: tableSchema,
    render: (recipe) => renderTableTemplate(recipe as SlotRecipe),
  },
  pagination: {
    schema: paginationSchema,
    render: (recipe) => renderPaginationTemplate(recipe as SlotRecipe),
  },
  "scroll-area": {
    schema: scrollAreaSchema,
    render: (recipe) => renderScrollAreaTemplate(recipe as SlotRecipe),
  },
  "aspect-ratio": {
    schema: aspectRatioSchema,
    render: (recipe) => renderAspectRatioTemplate(recipe as SlotRecipe),
  },
  menubar: {
    schema: menubarSchema,
    render: (recipe) => renderMenubarTemplate(recipe as SlotRecipe),
  },
  "navigation-menu": {
    schema: navigationMenuSchema,
    render: (recipe) => renderNavigationMenuTemplate(recipe as SlotRecipe),
  },
  typography: {
    schema: typographySchema,
    render: (recipe) => renderTypographyTemplate(recipe as SlotRecipe),
  },
  toast: {
    schema: toastSchema,
    render: (recipe) => renderToastTemplate(recipe as SlotRecipe),
  },
  resizable: {
    schema: resizableSchema,
    render: (recipe) => renderResizableTemplate(recipe as SlotRecipe),
  },
  sidebar: {
    schema: sidebarSchema,
    render: (recipe) => renderSidebarTemplate(recipe as SlotRecipe),
  },
  calendar: {
    schema: calendarSchema,
    render: (recipe) => renderCalendarTemplate(recipe as SlotRecipe),
  },
  "date-picker": {
    schema: datePickerSchema,
    render: (recipe) => renderDatePickerTemplate(recipe as SlotRecipe),
  },
  combobox: {
    schema: comboboxSchema,
    render: (recipe) => renderComboboxTemplate(recipe as SlotRecipe),
  },
  command: {
    schema: commandSchema,
    render: (recipe) => renderCommandTemplate(recipe as SlotRecipe),
  },
  "data-table": {
    schema: dataTableSchema,
    render: (recipe) => renderDataTableTemplate(recipe as SlotRecipe),
  },
  carousel: {
    schema: carouselSchema,
    render: (recipe) => renderCarouselTemplate(recipe as SlotRecipe),
  },
  chart: {
    schema: chartSchema,
    render: (recipe) => renderChartTemplate(recipe as SlotRecipe),
  },
  direction: {
    schema: directionSchema,
    render: (recipe) => renderDirectionTemplate(recipe as SlotRecipe),
  },
  "code-block": {
    schema: codeBlockSchema,
    render: (recipe) => renderCodeBlockTemplate(recipe as SlotRecipe),
  },
  message: {
    schema: messageSchema,
    render: (recipe) => renderMessageTemplate(recipe as SlotRecipe),
  },
  "message-scroller": {
    schema: messageScrollerSchema,
    render: (recipe) => renderMessageScrollerTemplate(recipe as SlotRecipe),
  },
  bubble: {
    schema: bubbleSchema,
    render: (recipe) => renderBubbleTemplate(recipe as SlotRecipe),
  },
  attachment: {
    schema: attachmentSchema,
    render: (recipe) => renderAttachmentTemplate(recipe as SlotRecipe),
  },
  trace: {
    schema: traceSchema,
    render: (recipe) => renderTraceTemplate(recipe as SlotRecipe),
  },
  marker: {
    schema: markerSchema,
    render: (recipe) => renderMarkerTemplate(recipe as SlotRecipe),
  },
  questionnaire: {
    schema: questionnaireSchema,
    render: (recipe) => renderQuestionnaireTemplate(recipe as SlotRecipe),
  },
  form: {
    schema: formSchema,
    render: (recipe) => renderFormTemplate(recipe as SlotRecipe),
  },
  sonner: {
    schema: sonnerSchema,
    render: (recipe) => renderSonnerTemplate(recipe as SlotRecipe),
  },
}

export const DESIGN_TOKENS: Record<DesignStyle, DesignTokens> = {
  default: defaultTokens,
  frosted: frostedTokens,
  crystal: crystalTokens,
  brutal: brutalTokens,
  vanguard: vanguardTokens,
}

export const RECIPES: Record<DesignStyle, Record<string, ComponentRecipe>> = {
  default: {
    button: defaultButtonRecipe,
    card: defaultCardRecipe,
    input: defaultInputRecipe,
    badge: defaultBadgeRecipe,
    textarea: defaultTextareaRecipe,
    label: defaultLabelRecipe,
    separator: defaultSeparatorRecipe,
    avatar: defaultAvatarRecipe,
    alert: defaultAlertRecipe,
    progress: defaultProgressRecipe,
    skeleton: defaultSkeletonRecipe,
    spinner: defaultSpinnerRecipe,
    kbd: defaultKbdRecipe,
    empty: defaultEmptyRecipe,
    checkbox: defaultCheckboxRecipe,
    switch: defaultSwitchRecipe,
    "radio-group": defaultRadioGroupRecipe,
    slider: defaultSliderRecipe,
    toggle: defaultToggleRecipe,
    "toggle-group": defaultToggleGroupRecipe,
    tabs: defaultTabsRecipe,
    accordion: defaultAccordionRecipe,
    collapsible: defaultCollapsibleRecipe,
    breadcrumb: defaultBreadcrumbRecipe,
    dialog: defaultDialogRecipe,
    "alert-dialog": defaultAlertDialogRecipe,
    sheet: defaultSheetRecipe,
    drawer: defaultDrawerRecipe,
    popover: defaultPopoverRecipe,
    tooltip: defaultTooltipRecipe,
    "hover-card": defaultHoverCardRecipe,
    "dropdown-menu": defaultDropdownMenuRecipe,
    "context-menu": defaultContextMenuRecipe,
    select: defaultSelectRecipe,
    field: defaultFieldRecipe,
    "input-group": defaultInputGroupRecipe,
    "button-group": defaultButtonGroupRecipe,
    "native-select": defaultNativeSelectRecipe,
    "input-otp": defaultInputOtpRecipe,
    item: defaultItemRecipe,
    table: defaultTableRecipe,
    pagination: defaultPaginationRecipe,
    "scroll-area": defaultScrollAreaRecipe,
    "aspect-ratio": defaultAspectRatioRecipe,
    menubar: defaultMenubarRecipe,
    "navigation-menu": defaultNavigationMenuRecipe,
    typography: defaultTypographyRecipe,
    toast: defaultToastRecipe,
    resizable: defaultResizableRecipe,
    sidebar: defaultSidebarRecipe,
    calendar: defaultCalendarRecipe,
    "date-picker": defaultDatePickerRecipe,
    combobox: defaultComboboxRecipe,
    command: defaultCommandRecipe,
    "data-table": defaultDataTableRecipe,
    carousel: defaultCarouselRecipe,
    chart: defaultChartRecipe,
    direction: defaultDirectionRecipe,
    "code-block": defaultCodeBlockRecipe,
    message: defaultMessageRecipe,
    "message-scroller": defaultMessageScrollerRecipe,
    bubble: defaultBubbleRecipe,
    attachment: defaultAttachmentRecipe,
    trace: defaultTraceRecipe,
    marker: defaultMarkerRecipe,
    questionnaire: defaultQuestionnaireRecipe,
    form: defaultFormRecipe,
    sonner: defaultSonnerRecipe,
  },
  frosted: {
    button: frostedButtonRecipe,
    card: frostedCardRecipe,
    input: frostedInputRecipe,
    badge: frostedBadgeRecipe,
    textarea: frostedTextareaRecipe,
    label: frostedLabelRecipe,
    separator: frostedSeparatorRecipe,
    avatar: frostedAvatarRecipe,
    alert: frostedAlertRecipe,
    progress: frostedProgressRecipe,
    skeleton: frostedSkeletonRecipe,
    spinner: frostedSpinnerRecipe,
    kbd: frostedKbdRecipe,
    empty: frostedEmptyRecipe,
    checkbox: frostedCheckboxRecipe,
    switch: frostedSwitchRecipe,
    "radio-group": frostedRadioGroupRecipe,
    slider: frostedSliderRecipe,
    toggle: frostedToggleRecipe,
    "toggle-group": frostedToggleGroupRecipe,
    tabs: frostedTabsRecipe,
    accordion: frostedAccordionRecipe,
    collapsible: frostedCollapsibleRecipe,
    breadcrumb: frostedBreadcrumbRecipe,
    dialog: frostedDialogRecipe,
    "alert-dialog": frostedAlertDialogRecipe,
    sheet: frostedSheetRecipe,
    drawer: frostedDrawerRecipe,
    popover: frostedPopoverRecipe,
    tooltip: frostedTooltipRecipe,
    "hover-card": frostedHoverCardRecipe,
    "dropdown-menu": frostedDropdownMenuRecipe,
    "context-menu": frostedContextMenuRecipe,
    select: frostedSelectRecipe,
    field: frostedFieldRecipe,
    "input-group": frostedInputGroupRecipe,
    "button-group": frostedButtonGroupRecipe,
    "native-select": frostedNativeSelectRecipe,
    "input-otp": frostedInputOtpRecipe,
    item: frostedItemRecipe,
    table: frostedTableRecipe,
    pagination: frostedPaginationRecipe,
    "scroll-area": frostedScrollAreaRecipe,
    "aspect-ratio": frostedAspectRatioRecipe,
    menubar: frostedMenubarRecipe,
    "navigation-menu": frostedNavigationMenuRecipe,
    typography: frostedTypographyRecipe,
    toast: frostedToastRecipe,
    resizable: frostedResizableRecipe,
    sidebar: frostedSidebarRecipe,
    calendar: frostedCalendarRecipe,
    "date-picker": frostedDatePickerRecipe,
    combobox: frostedComboboxRecipe,
    command: frostedCommandRecipe,
    "data-table": frostedDataTableRecipe,
    carousel: frostedCarouselRecipe,
    chart: frostedChartRecipe,
    direction: frostedDirectionRecipe,
    "code-block": frostedCodeBlockRecipe,
    message: frostedMessageRecipe,
    "message-scroller": frostedMessageScrollerRecipe,
    bubble: frostedBubbleRecipe,
    attachment: frostedAttachmentRecipe,
    trace: frostedTraceRecipe,
    marker: frostedMarkerRecipe,
    questionnaire: frostedQuestionnaireRecipe,
    form: frostedFormRecipe,
    sonner: frostedSonnerRecipe,
  },
  crystal: {
    button: crystalButtonRecipe,
    card: crystalCardRecipe,
    input: crystalInputRecipe,
    badge: crystalBadgeRecipe,
    textarea: crystalTextareaRecipe,
    label: crystalLabelRecipe,
    separator: crystalSeparatorRecipe,
    avatar: crystalAvatarRecipe,
    alert: crystalAlertRecipe,
    progress: crystalProgressRecipe,
    skeleton: crystalSkeletonRecipe,
    spinner: crystalSpinnerRecipe,
    kbd: crystalKbdRecipe,
    empty: crystalEmptyRecipe,
    checkbox: crystalCheckboxRecipe,
    switch: crystalSwitchRecipe,
    "radio-group": crystalRadioGroupRecipe,
    slider: crystalSliderRecipe,
    toggle: crystalToggleRecipe,
    "toggle-group": crystalToggleGroupRecipe,
    tabs: crystalTabsRecipe,
    accordion: crystalAccordionRecipe,
    collapsible: crystalCollapsibleRecipe,
    breadcrumb: crystalBreadcrumbRecipe,
    dialog: crystalDialogRecipe,
    "alert-dialog": crystalAlertDialogRecipe,
    sheet: crystalSheetRecipe,
    drawer: crystalDrawerRecipe,
    popover: crystalPopoverRecipe,
    tooltip: crystalTooltipRecipe,
    "hover-card": crystalHoverCardRecipe,
    "dropdown-menu": crystalDropdownMenuRecipe,
    "context-menu": crystalContextMenuRecipe,
    select: crystalSelectRecipe,
    field: crystalFieldRecipe,
    "input-group": crystalInputGroupRecipe,
    "button-group": crystalButtonGroupRecipe,
    "native-select": crystalNativeSelectRecipe,
    "input-otp": crystalInputOtpRecipe,
    item: crystalItemRecipe,
    table: crystalTableRecipe,
    pagination: crystalPaginationRecipe,
    "scroll-area": crystalScrollAreaRecipe,
    "aspect-ratio": crystalAspectRatioRecipe,
    menubar: crystalMenubarRecipe,
    "navigation-menu": crystalNavigationMenuRecipe,
    typography: crystalTypographyRecipe,
    toast: crystalToastRecipe,
    resizable: crystalResizableRecipe,
    sidebar: crystalSidebarRecipe,
    calendar: crystalCalendarRecipe,
    "date-picker": crystalDatePickerRecipe,
    combobox: crystalComboboxRecipe,
    command: crystalCommandRecipe,
    "data-table": crystalDataTableRecipe,
    carousel: crystalCarouselRecipe,
    chart: crystalChartRecipe,
    direction: crystalDirectionRecipe,
    "code-block": crystalCodeBlockRecipe,
    message: crystalMessageRecipe,
    "message-scroller": crystalMessageScrollerRecipe,
    bubble: crystalBubbleRecipe,
    attachment: crystalAttachmentRecipe,
    trace: crystalTraceRecipe,
    marker: crystalMarkerRecipe,
    questionnaire: crystalQuestionnaireRecipe,
    form: crystalFormRecipe,
    sonner: crystalSonnerRecipe,
  },
  brutal: {
    button: brutalButtonRecipe,
    card: brutalCardRecipe,
    input: brutalInputRecipe,
    badge: brutalBadgeRecipe,
    textarea: brutalTextareaRecipe,
    label: brutalLabelRecipe,
    separator: brutalSeparatorRecipe,
    avatar: brutalAvatarRecipe,
    alert: brutalAlertRecipe,
    progress: brutalProgressRecipe,
    skeleton: brutalSkeletonRecipe,
    spinner: brutalSpinnerRecipe,
    kbd: brutalKbdRecipe,
    empty: brutalEmptyRecipe,
    checkbox: brutalCheckboxRecipe,
    switch: brutalSwitchRecipe,
    "radio-group": brutalRadioGroupRecipe,
    slider: brutalSliderRecipe,
    toggle: brutalToggleRecipe,
    "toggle-group": brutalToggleGroupRecipe,
    tabs: brutalTabsRecipe,
    accordion: brutalAccordionRecipe,
    collapsible: brutalCollapsibleRecipe,
    breadcrumb: brutalBreadcrumbRecipe,
    dialog: brutalDialogRecipe,
    "alert-dialog": brutalAlertDialogRecipe,
    sheet: brutalSheetRecipe,
    drawer: brutalDrawerRecipe,
    popover: brutalPopoverRecipe,
    tooltip: brutalTooltipRecipe,
    "hover-card": brutalHoverCardRecipe,
    "dropdown-menu": brutalDropdownMenuRecipe,
    "context-menu": brutalContextMenuRecipe,
    select: brutalSelectRecipe,
    field: brutalFieldRecipe,
    "input-group": brutalInputGroupRecipe,
    "button-group": brutalButtonGroupRecipe,
    "native-select": brutalNativeSelectRecipe,
    "input-otp": brutalInputOtpRecipe,
    item: brutalItemRecipe,
    table: brutalTableRecipe,
    pagination: brutalPaginationRecipe,
    "scroll-area": brutalScrollAreaRecipe,
    "aspect-ratio": brutalAspectRatioRecipe,
    menubar: brutalMenubarRecipe,
    "navigation-menu": brutalNavigationMenuRecipe,
    typography: brutalTypographyRecipe,
    toast: brutalToastRecipe,
    resizable: brutalResizableRecipe,
    sidebar: brutalSidebarRecipe,
    calendar: brutalCalendarRecipe,
    "date-picker": brutalDatePickerRecipe,
    combobox: brutalComboboxRecipe,
    command: brutalCommandRecipe,
    "data-table": brutalDataTableRecipe,
    carousel: brutalCarouselRecipe,
    chart: brutalChartRecipe,
    direction: brutalDirectionRecipe,
    "code-block": brutalCodeBlockRecipe,
    message: brutalMessageRecipe,
    "message-scroller": brutalMessageScrollerRecipe,
    bubble: brutalBubbleRecipe,
    attachment: brutalAttachmentRecipe,
    trace: brutalTraceRecipe,
    marker: brutalMarkerRecipe,
    questionnaire: brutalQuestionnaireRecipe,
    form: brutalFormRecipe,
    sonner: brutalSonnerRecipe,
  },
  vanguard: {
    button: vanguardButtonRecipe,
    card: vanguardCardRecipe,
    input: vanguardInputRecipe,
    badge: vanguardBadgeRecipe,
    textarea: vanguardTextareaRecipe,
    label: vanguardLabelRecipe,
    separator: vanguardSeparatorRecipe,
    avatar: vanguardAvatarRecipe,
    alert: vanguardAlertRecipe,
    progress: vanguardProgressRecipe,
    skeleton: vanguardSkeletonRecipe,
    spinner: vanguardSpinnerRecipe,
    kbd: vanguardKbdRecipe,
    empty: vanguardEmptyRecipe,
    checkbox: vanguardCheckboxRecipe,
    switch: vanguardSwitchRecipe,
    "radio-group": vanguardRadioGroupRecipe,
    slider: vanguardSliderRecipe,
    toggle: vanguardToggleRecipe,
    "toggle-group": vanguardToggleGroupRecipe,
    tabs: vanguardTabsRecipe,
    accordion: vanguardAccordionRecipe,
    collapsible: vanguardCollapsibleRecipe,
    breadcrumb: vanguardBreadcrumbRecipe,
    dialog: vanguardDialogRecipe,
    "alert-dialog": vanguardAlertDialogRecipe,
    sheet: vanguardSheetRecipe,
    drawer: vanguardDrawerRecipe,
    popover: vanguardPopoverRecipe,
    tooltip: vanguardTooltipRecipe,
    "hover-card": vanguardHoverCardRecipe,
    "dropdown-menu": vanguardDropdownMenuRecipe,
    "context-menu": vanguardContextMenuRecipe,
    select: vanguardSelectRecipe,
    field: vanguardFieldRecipe,
    "input-group": vanguardInputGroupRecipe,
    "button-group": vanguardButtonGroupRecipe,
    "native-select": vanguardNativeSelectRecipe,
    "input-otp": vanguardInputOtpRecipe,
    item: vanguardItemRecipe,
    table: vanguardTableRecipe,
    pagination: vanguardPaginationRecipe,
    "scroll-area": vanguardScrollAreaRecipe,
    "aspect-ratio": vanguardAspectRatioRecipe,
    menubar: vanguardMenubarRecipe,
    "navigation-menu": vanguardNavigationMenuRecipe,
    typography: vanguardTypographyRecipe,
    toast: vanguardToastRecipe,
    resizable: vanguardResizableRecipe,
    sidebar: vanguardSidebarRecipe,
    calendar: vanguardCalendarRecipe,
    "date-picker": vanguardDatePickerRecipe,
    combobox: vanguardComboboxRecipe,
    command: vanguardCommandRecipe,
    "data-table": vanguardDataTableRecipe,
    carousel: vanguardCarouselRecipe,
    chart: vanguardChartRecipe,
    direction: vanguardDirectionRecipe,
    "code-block": vanguardCodeBlockRecipe,
    message: vanguardMessageRecipe,
    "message-scroller": vanguardMessageScrollerRecipe,
    bubble: vanguardBubbleRecipe,
    attachment: vanguardAttachmentRecipe,
    trace: vanguardTraceRecipe,
    marker: vanguardMarkerRecipe,
    questionnaire: vanguardQuestionnaireRecipe,
    form: vanguardFormRecipe,
    sonner: vanguardSonnerRecipe,
  },
}

export * from "./types"
