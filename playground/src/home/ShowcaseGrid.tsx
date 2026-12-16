/** @format */

import { useState } from "react";
import { Area, AreaChart, Bar, BarChart, XAxis } from "recharts";
import {
	ArrowRight,
	ArrowUp,
	BarChart3,
	Bell,
	BookOpen,
	Calendar as CalendarIcon,
	ChevronDown,
	ChevronRight,
	CreditCard,
	FileText,
	HelpCircle,
	Lock,
	Mail,
	Plus,
	RefreshCw,
	Search,
	Settings,
	Shield,
	Target,
	User,
	Users,
	Wallet,
} from "lucide-react";

import type { StyleKit } from "../website/kits";

const CONTRIBUTION_DATA = [
	{ month: "Dec", value: 48 },
	{ month: "Jan", value: 86 },
	{ month: "Feb", value: 74 },
	{ month: "Mar", value: 94 },
	{ month: "Apr", value: 58 },
];

const ANALYTICS_DATA = [
	{ day: "1", v: 22 },
	{ day: "2", v: 46 },
	{ day: "3", v: 34 },
	{ day: "4", v: 26 },
	{ day: "5", v: 58 },
	{ day: "6", v: 64 },
];

const POWER_DATA = [
	{ hr: "6a", kw: 18 },
	{ hr: "8a", kw: 42 },
	{ hr: "10a", kw: 34 },
	{ hr: "12p", kw: 52 },
	{ hr: "2p", kw: 48 },
	{ hr: "4p", kw: 36 },
	{ hr: "6p", kw: 60 },
	{ hr: "8p", kw: 50 },
];

const CONTRIBUTION_CONFIG = {
	value: { label: "Activity", color: "var(--primary)" },
};

const ANALYTICS_CONFIG = {
	v: { label: "Visitors", color: "var(--primary)" },
};

const POWER_CONFIG = {
	kw: { label: "kW", color: "var(--primary)" },
};

function MiniQrSvg() {
	return (
		<svg
			viewBox='0 0 25 25'
			className='size-32 text-foreground'
			fill='currentColor'
			aria-hidden='true'
		>
			{/* Top-left finder */}
			<path d='M0 0h7v7H0V0zm1 1v5h5V1H1zm1 1h3v3H2V2z' />
			{/* Top-right finder */}
			<path d='M18 0h7v7h-7V0zm1 1v5h5V1h-5zm1 1h3v3h-3V2z' />
			{/* Bottom-left finder */}
			<path d='M0 18h7v7H0v-7zm1 1v5h5v-5H1zm1 1h3v3H2v-3z' />
			{/* Data modules */}
			<rect x='9' y='1' width='2' height='2' />
			<rect x='13' y='1' width='2' height='2' />
			<rect x='11' y='3' width='2' height='2' />
			<rect x='9' y='6' width='3' height='2' />
			<rect x='14' y='5' width='2' height='3' />
			<rect x='1' y='9' width='2' height='3' />
			<rect x='5' y='9' width='3' height='2' />
			<rect x='10' y='9' width='2' height='4' />
			<rect x='14' y='10' width='3' height='2' />
			<rect x='19' y='9' width='2' height='3' />
			<rect x='23' y='9' width='2' height='2' />
			<rect x='2' y='13' width='3' height='2' />
			<rect x='7' y='13' width='2' height='3' />
			<rect x='12' y='14' width='3' height='2' />
			<rect x='17' y='13' width='2' height='4' />
			<rect x='21' y='13' width='3' height='2' />
			<rect x='9' y='18' width='2' height='3' />
			<rect x='13' y='18' width='3' height='2' />
			<rect x='18' y='18' width='2' height='2' />
			<rect x='22' y='18' width='3' height='3' />
			<rect x='11' y='22' width='3' height='2' />
			<rect x='16' y='21' width='2' height='4' />
			<rect x='20' y='22' width='2' height='3' />
		</svg>
	);
}

export function ShowcaseGrid({
	kit,
	styleName,
}: {
	kit: StyleKit;
	styleName: string;
}) {
	const [payout, setPayout] = useState([2500]);
	const [chatText, setChatText] = useState(
		"I'm building a chat for our app and want to swap styles live...",
	);

	const {
		AlertDialog,
		Badge,
		Breadcrumb,
		Button,
		ButtonGroup,
		Card,
		Chart,
		Checkbox,
		Input,
		InputGroup,
		Item,
		Label,
		Progress,
		Select,
		Separator,
		Slider,
		Spinner,
		Switch,
		Textarea,
	} = kit;

	return (
		<section className='w-full px-4 py-14 sm:px-6 lg:px-8'>
			<div className='grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 items-start'>
				{/* COLUMN 1 */}
				<div className='flex flex-col gap-5'>
					{/* Card 1: Primitives Sampler */}
					<Card.Card>
						<Card.CardContent className='space-y-3 pt-4'>
							<div className='flex flex-wrap items-center gap-1.5'>
								<Button.Button size='sm'>
									Button <ArrowRight className='size-3.5' />
								</Button.Button>
								<Button.Button variant='secondary' size='sm'>
									Secondary
								</Button.Button>
								<Button.Button variant='outline' size='sm'>
									Outline
								</Button.Button>
							</div>

							<InputGroup.InputGroup>
								<InputGroup.InputGroupInput placeholder='Name' />
								<InputGroup.InputGroupAddon align='inline-end'>
									<Search />
								</InputGroup.InputGroupAddon>
							</InputGroup.InputGroup>

							<Textarea.Textarea rows={2} placeholder='Message' />

							<div className='flex flex-wrap items-center justify-between gap-2'>
								<div className='flex flex-wrap items-center gap-1.5'>
									<Badge.Badge>Badge</Badge.Badge>
									<Badge.Badge variant='secondary'>
										Secondary
									</Badge.Badge>
									<Badge.Badge variant='outline'>Outline</Badge.Badge>
								</div>
								<div className='flex items-center gap-1.5'>
									<Checkbox.Checkbox
										defaultChecked
										aria-label='Check 1'
									/>
									<Checkbox.Checkbox
										defaultChecked
										aria-label='Check 2'
									/>
								</div>
							</div>

							<div className='flex flex-wrap items-center justify-between gap-2'>
								<AlertDialog.AlertDialog>
									<AlertDialog.AlertDialogTrigger
										render={
											<Button.Button variant='outline' size='xs'>
												Alert Dialog
											</Button.Button>
										}
									/>
									<AlertDialog.AlertDialogContent>
										<AlertDialog.AlertDialogHeader>
											<AlertDialog.AlertDialogTitle>
												Confirm action?
											</AlertDialog.AlertDialogTitle>
											<AlertDialog.AlertDialogDescription>
												Styled live with PolyCN {styleName}.
											</AlertDialog.AlertDialogDescription>
										</AlertDialog.AlertDialogHeader>
										<AlertDialog.AlertDialogFooter>
											<AlertDialog.AlertDialogCancel>
												Cancel
											</AlertDialog.AlertDialogCancel>
											<AlertDialog.AlertDialogAction>
												Continue
											</AlertDialog.AlertDialogAction>
										</AlertDialog.AlertDialogFooter>
									</AlertDialog.AlertDialogContent>
								</AlertDialog.AlertDialog>

								<ButtonGroup.ButtonGroup>
									<Button.Button variant='outline' size='xs'>
										Button Group
									</Button.Button>
									<Button.Button
										variant='outline'
										size='icon-xs'
										aria-label='More'
									>
										<ChevronDown className='size-3' />
									</Button.Button>
								</ButtonGroup.ButtonGroup>

								<Switch.Switch defaultChecked aria-label='Toggle' />
							</div>
						</Card.CardContent>
					</Card.Card>

					{/* Mini Navigation 2x2 Grid */}
					<div className='grid grid-cols-2 gap-3'>
						{[
							{
								heading: "Planning",
								items: [
									{ icon: FileText, label: "Documents" },
									{ icon: Wallet, label: "Budget" },
									{ icon: BarChart3, label: "Reports" },
									{ icon: Target, label: "Goals" },
									{ icon: CalendarIcon, label: "Calendar" },
								],
							},
							{
								heading: "Support",
								items: [
									{ icon: HelpCircle, label: "Help Center" },
									{ icon: BookOpen, label: "Docs" },
									{ icon: Mail, label: "Contact Us" },
									{ icon: Shield, label: "Status" },
									{ icon: Users, label: "Community" },
								],
							},
							{
								heading: "Overview",
								items: [
									{
										icon: BarChart3,
										label: "Analytics",
										active: true,
									},
									{ icon: RefreshCw, label: "Transactions" },
									{ icon: Target, label: "Investments" },
									{ icon: Wallet, label: "Accounts" },
								],
							},
							{
								heading: "Account",
								items: [
									{ icon: User, label: "Profile" },
									{ icon: CreditCard, label: "Billing", active: true },
									{ icon: Bell, label: "Notifications" },
									{ icon: Settings, label: "Security" },
								],
							},
						].map((group) => (
							<Card.Card key={group.heading} className='p-3'>
								<p className='mb-2 text-[11px] font-medium text-muted-foreground'>
									{group.heading}
								</p>
								<ul className='space-y-1'>
									{group.items.map((it) => {
										const Icon = it.icon;
										return (
											<li
												key={it.label}
												className={`flex items-center gap-2 rounded-md px-1.5 py-1 text-xs ${
													it.active
														? "bg-muted font-medium text-foreground"
														: "text-foreground/80"
												}`}
											>
												<Icon className='size-3.5 shrink-0 text-muted-foreground' />
												<span className='truncate'>{it.label}</span>
											</li>
										);
									})}
								</ul>
							</Card.Card>
						))}
					</div>

					{/* Savings Targets Card */}
					<Card.Card>
						<Card.CardHeader className='pb-2'>
							<Card.CardTitle className='text-sm'>
								Savings Targets
							</Card.CardTitle>
							<Card.CardDescription className='text-xs'>
								Active milestones for your portfolio.
							</Card.CardDescription>
						</Card.CardHeader>
						<Card.CardContent className='space-y-4'>
							<div className='space-y-1.5'>
								<p className='text-[10px] font-medium uppercase tracking-wider text-muted-foreground'>
									Retirement
								</p>
								<p className='text-xl font-medium tracking-tight'>
									$420,000
								</p>
								<Progress.Progress value={65}>
									<Progress.ProgressTrack>
										<Progress.ProgressIndicator />
									</Progress.ProgressTrack>
								</Progress.Progress>
								<div className='flex justify-between text-[11px] text-muted-foreground'>
									<span>65% achieved</span>
									<span>$273,000</span>
								</div>
							</div>
							<Separator.Separator />
							<div className='space-y-1.5'>
								<p className='text-[10px] font-medium uppercase tracking-wider text-muted-foreground'>
									Real Estate
								</p>
								<p className='text-xl font-medium tracking-tight'>
									$85,000
								</p>
								<Progress.Progress value={32}>
									<Progress.ProgressTrack>
										<Progress.ProgressIndicator />
									</Progress.ProgressTrack>
								</Progress.Progress>
								<div className='flex justify-between text-[11px] text-muted-foreground'>
									<span>32% achieved</span>
									<span>$27,200</span>
								</div>
							</div>
						</Card.CardContent>
					</Card.Card>
				</div>

				{/* COLUMN 2 */}
				<div className='flex flex-col gap-5'>
					{/* Contribution History Card */}
					<Card.Card>
						<Card.CardHeader className='pb-2'>
							<Card.CardTitle className='text-sm'>
								Contribution History
							</Card.CardTitle>
							<Card.CardDescription className='text-xs'>
								Last 6 months of activity
							</Card.CardDescription>
						</Card.CardHeader>
						<Card.CardContent className='space-y-3'>
							<Chart.ChartContainer
								config={CONTRIBUTION_CONFIG}
								className='h-36 w-full'
							>
								<BarChart data={CONTRIBUTION_DATA}>
									<XAxis
										dataKey='month'
										tickLine={false}
										axisLine={false}
									/>
									<Chart.ChartTooltip
										content={<Chart.ChartTooltipContent />}
									/>
									<Bar
										dataKey='value'
										fill='var(--color-value)'
										radius={6}
									/>
								</BarChart>
							</Chart.ChartContainer>

							<div className='grid grid-cols-2 gap-2'>
								<div className='rounded-lg bg-muted/60 p-2.5'>
									<p className='text-[10px] uppercase tracking-wider text-muted-foreground'>
										Upcoming
									</p>
									<p className='text-xs font-medium mt-0.5'>
										May 2026
									</p>
									<p className='text-[11px] text-muted-foreground'>
										Scheduled
									</p>
								</div>
								<div className='rounded-lg bg-muted/60 p-2.5'>
									<p className='text-[10px] uppercase tracking-wider text-muted-foreground'>
										Savings Plan
									</p>
									<p className='text-xs font-medium mt-0.5'>
										Accelerated
									</p>
									<p className='text-[11px] text-muted-foreground'>
										Recurring
									</p>
								</div>
							</div>

							<Button.Button className='w-full' size='sm'>
								View Full Report
							</Button.Button>
						</Card.CardContent>
					</Card.Card>

					{/* Claimable Balance Card */}
					<Card.Card>
						<Card.CardHeader className='pb-2'>
							<Card.CardDescription className='text-xs'>
								Claimable Balance
							</Card.CardDescription>
							<Card.CardTitle className='text-2xl font-medium tracking-tight'>
								$1,211.29
							</Card.CardTitle>
							<div className='pt-1'>
								<Badge.Badge variant='secondary'>
									Pending Setup
								</Badge.Badge>
							</div>
						</Card.CardHeader>
						<Card.CardContent className='space-y-2 text-xs'>
							<div className='flex justify-between'>
								<span className='text-muted-foreground'>
									Net Royalties
								</span>
								<span className='font-medium'>$1,248.75</span>
							</div>
							<div className='flex justify-between'>
								<span className='text-muted-foreground'>
									Processing Fee
								</span>
								<span className='font-medium'>-$37.46</span>
							</div>
							<Separator.Separator />
							<div className='flex justify-between font-medium'>
								<span>Total Ready to Claim</span>
								<span>$1,211.29 USD</span>
							</div>
							<p className='pt-1 text-[11px] leading-relaxed text-muted-foreground'>
								Once your bank is connected, balances over $10.00 are
								automatically eligible for monthly distribution.
							</p>
						</Card.CardContent>
					</Card.Card>

					{/* Q2 Dividend Income Card */}
					<Card.Card>
						<Card.CardHeader className='pb-2'>
							<Card.CardTitle className='text-sm'>
								Q2 Dividend Income
							</Card.CardTitle>
							<Card.CardDescription className='text-xs'>
								Quarterly payouts across your holdings.
							</Card.CardDescription>
						</Card.CardHeader>
						<Card.CardContent className='space-y-2'>
							{[
								{
									name: "Vanguard",
									shares: "450 Shares",
									bars: [40, 65, 55, 90],
								},
								{
									name: "S&P 500 VOO",
									shares: "112 Shares",
									bars: [55, 70, 88, 72],
								},
								{
									name: "Apple AAPL",
									shares: "85 Shares",
									bars: [35, 50, 62, 80],
								},
							].map((h) => (
								<div
									key={h.name}
									className='flex items-center justify-between rounded-lg bg-muted/45 px-2.5 py-2'
								>
									<div>
										<p className='text-xs font-medium'>{h.name}</p>
										<p className='text-[11px] text-muted-foreground'>
											{h.shares}
										</p>
									</div>
									<div className='flex h-6 items-end gap-1'>
										{h.bars.map((v, i) => (
											<span
												key={i}
												style={{ height: `${v}%` }}
												className='w-1.5 rounded-t-xs bg-primary/70'
											/>
										))}
									</div>
								</div>
							))}
						</Card.CardContent>
					</Card.Card>
				</div>

				{/* COLUMN 3 */}
				<div className='flex flex-col gap-5'>
					{/* Set a new milestone Card */}
					<Card.Card>
						<Card.CardHeader className='pb-2'>
							<Card.CardTitle className='text-sm'>
								Set a new milestone
							</Card.CardTitle>
							<Card.CardDescription className='text-xs'>
								Define your financial target and pace your savings.
							</Card.CardDescription>
						</Card.CardHeader>
						<Card.CardContent className='space-y-3'>
							<div className='space-y-1'>
								<Label.Label htmlFor='sg-goal'>Goal Name</Label.Label>
								<Input.Input
									id='sg-goal'
									placeholder='e.g. New Car, Home Downpayment'
								/>
							</div>
							<div className='grid grid-cols-2 gap-2'>
								<div className='space-y-1'>
									<Label.Label htmlFor='sg-amt'>
										Target Amount
									</Label.Label>
									<Input.Input id='sg-amt' defaultValue='$15,000' />
								</div>
								<div className='space-y-1'>
									<Label.Label htmlFor='sg-date'>
										Target Date
									</Label.Label>
									<Input.Input id='sg-date' defaultValue='Dec 2026' />
								</div>
							</div>
							<div className='flex flex-col gap-1.5 pt-1'>
								<Button.Button size='sm' className='w-full'>
									Create Goal
								</Button.Button>
								<Button.Button
									variant='ghost'
									size='sm'
									className='w-full'
								>
									Cancel
								</Button.Button>
							</div>
						</Card.CardContent>
					</Card.Card>

					{/* Payout Threshold Card */}
					<Card.Card>
						<Card.CardHeader className='pb-2'>
							<Card.CardTitle className='text-sm'>
								Payout Threshold
							</Card.CardTitle>
							<Card.CardDescription className='text-xs'>
								Set the minimum balance before a payout triggers.
							</Card.CardDescription>
						</Card.CardHeader>
						<Card.CardContent className='space-y-3'>
							<div className='space-y-1'>
								<Label.Label>Preferred Currency</Label.Label>
								<Select.Select defaultValue='usd'>
									<Select.SelectTrigger className='w-full'>
										<Select.SelectValue />
									</Select.SelectTrigger>
									<Select.SelectContent>
										<Select.SelectItem value='usd'>
											USD — United States Dollar
										</Select.SelectItem>
										<Select.SelectItem value='eur'>
											EUR — Euro
										</Select.SelectItem>
										<Select.SelectItem value='gbp'>
											GBP — British Pound
										</Select.SelectItem>
									</Select.SelectContent>
								</Select.Select>
							</div>

							<div className='space-y-1.5'>
								<div className='flex items-baseline justify-between'>
									<span className='text-xs font-medium'>
										Minimum Payout
									</span>
									<span className='text-base font-medium tabular-nums'>
										${payout[0].toLocaleString()}.00
									</span>
								</div>
								<Slider.Slider
									value={payout}
									onValueChange={(v) =>
										setPayout(Array.isArray(v) ? [...v] : [v])
									}
									min={50}
									max={10000}
									step={50}
								/>
								<div className='flex justify-between text-[10px] text-muted-foreground'>
									<span>$50 (MIN)</span>
									<span>$10,000 (MAX)</span>
								</div>
							</div>

							<div className='space-y-1'>
								<Label.Label htmlFor='sg-notes'>Notes</Label.Label>
								<Textarea.Textarea
									id='sg-notes'
									rows={2}
									placeholder='Add notes for this payout configuration...'
								/>
							</div>

							<Button.Button size='sm' className='w-full'>
								Save Threshold
							</Button.Button>
						</Card.CardContent>
					</Card.Card>

					{/* Account Access Card */}
					<Card.Card>
						<Card.CardHeader className='pb-2'>
							<Card.CardTitle className='text-sm'>
								Account Access
							</Card.CardTitle>
							<Card.CardDescription className='text-xs'>
								Update your credentials or re-authenticate.
							</Card.CardDescription>
						</Card.CardHeader>
						<Card.CardContent className='space-y-3'>
							<div className='space-y-1'>
								<Label.Label htmlFor='sg-email'>
									Email Address
								</Label.Label>
								<Input.Input
									id='sg-email'
									defaultValue='builder@polycn.dev'
								/>
							</div>
							<div className='space-y-1'>
								<div className='flex items-center justify-between'>
									<Label.Label htmlFor='sg-pass'>
										Current Password
									</Label.Label>
									<span className='text-[10px] font-medium uppercase text-muted-foreground'>
										Forgot?
									</span>
								</div>
								<Input.Input
									id='sg-pass'
									type='password'
									defaultValue='••••••••••••'
								/>
							</div>
							<Button.Button
								variant='secondary'
								size='sm'
								className='w-full'
							>
								<Lock className='size-3.5' />
								Update Security
							</Button.Button>
						</Card.CardContent>
					</Card.Card>
				</div>

				{/* COLUMN 4 */}
				<div className='flex flex-col gap-5'>
					{/* QR / Connect Device Card */}
					<Card.Card className='text-center'>
						<Card.CardContent className='flex flex-col items-center gap-3 pt-5 pb-5'>
							<div className='rounded-xl bg-background p-3 border border-border/60'>
								<MiniQrSvg />
							</div>
							<div className='space-y-1'>
								<p className='text-sm font-medium'>
									Scan to connect your mobile device
								</p>
								<p className='text-xs text-muted-foreground'>
									Preview{" "}
									<code className='font-mono'>{styleName}</code> live
									on any screen or link your CLI.
								</p>
							</div>
						</Card.CardContent>
					</Card.Card>

					{/* New Chat AI Card */}
					<Card.Card className='flex flex-col justify-between'>
						<Card.CardHeader className='flex flex-row items-center justify-between pb-2'>
							<div>
								<Card.CardTitle className='text-sm'>
									New Chat
								</Card.CardTitle>
								<Card.CardDescription className='text-xs'>
									How can I help you today?
								</Card.CardDescription>
							</div>
							<Button.Button
								variant='ghost'
								size='icon-xs'
								aria-label='Reset'
							>
								<RefreshCw className='size-3.5' />
							</Button.Button>
						</Card.CardHeader>
						<Card.CardContent className='space-y-5'>
							<div className='flex flex-col items-center justify-center gap-2 py-6 text-center'>
								<Spinner.Spinner />
								<p className='text-sm font-medium'>Morning, PolyCN!</p>
								<p className='max-w-50 text-xs text-muted-foreground'>
									What are we building today? Press send to start a new
									conversation.
								</p>
							</div>

							<div className='rounded-xl border border-border/70 bg-muted/40 p-2.5 space-y-2'>
								<Textarea.Textarea
									rows={2}
									value={chatText}
									onChange={(e) => setChatText(e.target.value)}
									className='border-0 bg-transparent p-0 text-xs shadow-none focus-visible:ring-0'
								/>
								<div className='flex items-center justify-between'>
									<Button.Button
										variant='ghost'
										size='icon-xs'
										aria-label='Attach'
									>
										<Plus className='size-3.5' />
									</Button.Button>
									<Button.Button size='icon-xs' aria-label='Send'>
										<ArrowUp className='size-3.5' />
									</Button.Button>
								</div>
							</div>
						</Card.CardContent>
					</Card.Card>

					{/* Breadcrumb + Payments Items Card */}
					<Card.Card>
						<Card.CardHeader className='pb-2'>
							<Breadcrumb.Breadcrumb>
								<Breadcrumb.BreadcrumbList>
									<Breadcrumb.BreadcrumbItem>
										<Breadcrumb.BreadcrumbLink href='#home'>
											Home
										</Breadcrumb.BreadcrumbLink>
									</Breadcrumb.BreadcrumbItem>
									<Breadcrumb.BreadcrumbSeparator />
									<Breadcrumb.BreadcrumbItem>
										<Breadcrumb.BreadcrumbEllipsis />
									</Breadcrumb.BreadcrumbItem>
									<Breadcrumb.BreadcrumbSeparator />
									<Breadcrumb.BreadcrumbItem>
										<Breadcrumb.BreadcrumbPage>
											Payments
										</Breadcrumb.BreadcrumbPage>
									</Breadcrumb.BreadcrumbItem>
								</Breadcrumb.BreadcrumbList>
							</Breadcrumb.Breadcrumb>
						</Card.CardHeader>
						<Card.CardContent className='space-y-1'>
							<Item.ItemGroup>
								{[
									{
										title: "Change transfer limit",
										desc: "Adjust how much you can send.",
									},
									{
										title: "Scheduled transfers",
										desc: "Set up a transfer in advance.",
									},
									{
										title: "Recurring payments",
										desc: "Manage automated card charges.",
									},
								].map((row) => (
									<Item.Item
										key={row.title}
										variant='default'
										size='xs'
									>
										<Item.ItemMedia variant='icon'>
											<Settings />
										</Item.ItemMedia>
										<Item.ItemContent>
											<Item.ItemTitle>{row.title}</Item.ItemTitle>
											<Item.ItemDescription>
												{row.desc}
											</Item.ItemDescription>
										</Item.ItemContent>
										<ChevronRight className='size-3.5 text-muted-foreground' />
									</Item.Item>
								))}
							</Item.ItemGroup>
						</Card.CardContent>
					</Card.Card>
				</div>

				{/* COLUMN 5 */}
				<div className='flex flex-col gap-5'>
					{/* Distribute Release Card */}
					<Card.Card className='text-center'>
						<Card.CardContent className='flex flex-col items-center gap-3 pt-6 pb-5'>
							<span className='inline-flex size-9 items-center justify-center rounded-full bg-muted text-foreground'>
								<Plus className='size-4' />
							</span>
							<div className='space-y-1'>
								<p className='text-sm font-medium'>
									Distribute Registry
								</p>
								<p className='text-xs text-muted-foreground'>
									Publish your compiled PolyCN style so any AI or dev
									can install it.
								</p>
							</div>
							<Button.Button size='sm'>Create Release</Button.Button>
						</Card.CardContent>
					</Card.Card>

					{/* Analytics Mini Card */}
					<Card.Card>
						<Card.CardHeader className='flex flex-row items-start justify-between pb-1'>
							<div>
								<Card.CardTitle className='text-sm'>
									Analytics
								</Card.CardTitle>
								<div className='mt-1 flex items-center gap-1.5'>
									<span className='text-xs text-muted-foreground'>
										418.2K Visitors
									</span>
									<Badge.Badge>+10%</Badge.Badge>
								</div>
							</div>
							<Button.Button variant='outline' size='xs'>
								View Analytics
							</Button.Button>
						</Card.CardHeader>
						<Card.CardContent className='pt-2'>
							<Chart.ChartContainer
								config={ANALYTICS_CONFIG}
								className='h-24 w-full'
							>
								<AreaChart data={ANALYTICS_DATA}>
									<Area
										type='monotone'
										dataKey='v'
										stroke='var(--color-v)'
										fill='var(--color-v)'
										fillOpacity={0.18}
										strokeWidth={2}
									/>
								</AreaChart>
							</Chart.ChartContainer>
						</Card.CardContent>
					</Card.Card>

					{/* Notifications Card */}
					<Card.Card>
						<Card.CardHeader className='pb-2'>
							<Card.CardTitle className='text-sm'>
								Notifications
							</Card.CardTitle>
							<Card.CardDescription className='text-xs'>
								Choose which email and push alerts to receive.
							</Card.CardDescription>
						</Card.CardHeader>
						<Card.CardContent className='space-y-3'>
							{[
								{
									id: "n-tx",
									title: "Transaction alerts",
									desc: "Deposits, withdrawals, and transfers.",
									checked: true,
								},
								{
									id: "n-sec",
									title: "Security alerts",
									desc: "Login attempts and account changes.",
									checked: true,
								},
								{
									id: "n-goal",
									title: "Goal milestones",
									desc: "Updates at 25%, 50%, 75%, and 100%.",
									checked: false,
								},
								{
									id: "n-mkt",
									title: "Market updates",
									desc: "Daily portfolio summary and price alerts.",
									checked: false,
								},
							].map((item) => (
								<label
									key={item.id}
									htmlFor={item.id}
									className='flex items-start gap-2.5 cursor-pointer'
								>
									<Checkbox.Checkbox
										id={item.id}
										defaultChecked={item.checked}
										className='mt-0.5'
									/>
									<span className='space-y-0.5'>
										<span className='block text-xs font-medium leading-none'>
											{item.title}
										</span>
										<span className='block text-[11px] text-muted-foreground'>
											{item.desc}
										</span>
									</span>
								</label>
							))}
							<Button.Button size='sm' className='w-full mt-1'>
								Save Preferences
							</Button.Button>
						</Card.CardContent>
					</Card.Card>

					{/* Power Usage Card */}
					<Card.Card>
						<Card.CardHeader className='pb-1'>
							<Card.CardTitle className='text-sm'>
								Power Usage
							</Card.CardTitle>
							<Card.CardDescription className='text-xs'>
								Whole Home
							</Card.CardDescription>
						</Card.CardHeader>
						<Card.CardContent className='space-y-3'>
							<Chart.ChartContainer
								config={POWER_CONFIG}
								className='h-28 w-full'
							>
								<BarChart data={POWER_DATA}>
									<XAxis
										dataKey='hr'
										tickLine={false}
										axisLine={false}
									/>
									<Bar
										dataKey='kw'
										fill='var(--color-kw)'
										radius={3}
									/>
								</BarChart>
							</Chart.ChartContainer>
							<div className='grid grid-cols-2 gap-2 border-t border-border/60 pt-2 text-xs'>
								<div>
									<p className='text-[10px] text-muted-foreground'>
										Currently Using
									</p>
									<p className='font-medium'>3.4 kW</p>
								</div>
								<div>
									<p className='text-[10px] text-muted-foreground'>
										Solar Gen
									</p>
									<p className='font-medium'>+1.2 kW</p>
								</div>
							</div>
						</Card.CardContent>
					</Card.Card>
				</div>
			</div>
		</section>
	);
}
