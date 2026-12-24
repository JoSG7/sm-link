"use client"

import { useEffect, useMemo, useState } from "react"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { IconChartLine } from "@tabler/icons-react"
import {
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent,
	type ChartConfig,
} from "@/components/shadcn/chart"
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/shadcn/select"
import { formatAnalyticsDate } from "../../utils/formatDate"
import { DailyStatusView } from "@/types/analytics"
import { isValid, parseISO } from "date-fns"

type DateRange = "week" | "month" | "quarter" | "all"

const dateRangeOptions: Record<DateRange, { label: string }> = {
	week: { label: "Last 7 days" },
	month: { label: "Last month" },
	quarter: { label: "Last 3 months" },
	all: { label: "All available" },
}

const chartConfig = {
	success: {
		label: "Success",
		color: "#22c55e",
	},
	expired: {
		label: "Expired",
		color: "#f59e0b",
	},
	wrong_password: {
		label: "Wrong password",
		color: "#ef4444",
	},
} satisfies ChartConfig

export function LinkViewsAreaChart({ views }: { views: DailyStatusView[] }) {
	const [dateRange, setDateRange] = useState<DateRange>("month")
	const [today, setToday] = useState<string | null>(null)

	useEffect(() => {
		setToday(new Date().toISOString().slice(0, 10))
	}, [])

	const validViews = useMemo(() => {
		return (views ?? []).filter(view => {
			return typeof view?.date === "string" && isValid(parseISO(view.date))
		})
	}, [views])

	const dateBounds = useMemo(() => {
		if (!today) return null

		const currentDate = parseISO(today)

		if (dateRange === "week") {
			const start = new Date(currentDate)
			start.setDate(start.getDate() - 6)
			return { start, end: currentDate }
		}

		if (dateRange === "month") {
			return {
				start: new Date(currentDate.getFullYear(), currentDate.getMonth(), 1),
				end: currentDate,
			}
		}

		if (dateRange === "quarter") {
			return {
				start: new Date(currentDate.getFullYear(), currentDate.getMonth() - 2, 1),
				end: currentDate,
			}
		}

		const dates = validViews.map(view => parseISO(view.date)).sort((first, second) => first.getTime() - second.getTime())
		return dates.length ? { start: dates[0], end: dates[dates.length - 1] } : null
	}, [dateRange, today, validViews])

	const filteredViews = useMemo(() => {
		if (!dateBounds) return []

		return validViews.filter(view => {
			const date = parseISO(view.date)
			return date >= dateBounds.start && date <= dateBounds.end
		})
	}, [dateBounds, validViews])

	const chartData = filteredViews.map(view => ({
		...view,
		label: formatAnalyticsDate(view.date),
	}))

	const hasSuccess = chartData.some(view => view.success > 0)
	const hasExpired = chartData.some(view => view.expired > 0)
	const hasWrongPassword = chartData.some(view => view.wrong_password > 0)

	return (
		<article className="overflow-hidden rounded-2xl border border-subtle bg-card shadow-card">

			<div className="flex items-start justify-between gap-4 border-b border-neutral-800/80 p-5 sm:p-6">
				<div>
					<h2 className="text-xl font-semibold text-neutral-100">Visits over time</h2>
					<p className="mt-1 text-sm text-neutral-400">Visits by status during {dateRangeOptions[dateRange].label.toLowerCase()}</p>
				</div>
				<div className="flex items-center gap-4">
					<div className="hidden items-center gap-4 text-sm text-neutral-300 sm:flex">
						{hasSuccess && <span className="flex items-center gap-2"><span className="size-2.5 rounded-sm bg-green-500" />Success</span>}
						{hasExpired && <span className="flex items-center gap-2"><span className="size-2.5 rounded-sm bg-amber-500" />Expired</span>}
						{hasWrongPassword && <span className="flex items-center gap-2"><span className="size-2.5 rounded-sm bg-red-500" />Wrong password</span>}
					</div>
					<Select value={dateRange} onValueChange={value => setDateRange(value as DateRange)}>
						<SelectTrigger size="sm" aria-label="Filter chart by date range" className="w-40 border-neutral-800 bg-neutral-900 text-neutral-200">
							<SelectValue placeholder="Date range" />
						</SelectTrigger>
						<SelectContent className="border-neutral-800 bg-neutral-900 text-neutral-200">
							{Object.entries(dateRangeOptions).map(([value, option]) => (
								<SelectItem key={value} value={value} className="text-neutral-300 focus:bg-neutral-800 focus:text-green-300">
									{option.label}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
				</div>
			</div>

			{chartData.length === 0 ? (
				<div className="flex min-h-64 flex-col items-center justify-center px-6 py-10 text-center">
					<span className="flex size-11 items-center justify-center rounded-xl bg-neutral-800 text-neutral-500 ring-1 ring-neutral-500/20">
						<IconChartLine className="size-5" />
					</span>
					<p className="mt-4 text-base font-medium text-neutral-200">No visits in this period</p>
					<p className="mt-1 max-w-sm text-sm text-neutral-500">Try a wider date range to see activity for this link.</p>
				</div>
			) : (
				<ChartContainer config={chartConfig} className="h-80 w-full aspect-auto p-5 sm:p-7">
					<AreaChart accessibilityLayer data={chartData} margin={{ top: 12, right: 8, left: -12, bottom: 0 }}>
						<defs>
							<linearGradient id="link-success-fill" x1="0" y1="0" x2="0" y2="1">
								<stop offset="5%" stopColor="#22c55e" stopOpacity={0.38} />
								<stop offset="95%" stopColor="#22c55e" stopOpacity={0.03} />
							</linearGradient>
							<linearGradient id="link-expired-fill" x1="0" y1="0" x2="0" y2="1">
								<stop offset="5%" stopColor="#f59e0b" stopOpacity={0.38} />
								<stop offset="95%" stopColor="#f59e0b" stopOpacity={0.03} />
							</linearGradient>
							<linearGradient id="link-wrong-password-fill" x1="0" y1="0" x2="0" y2="1">
								<stop offset="5%" stopColor="#ef4444" stopOpacity={0.38} />
								<stop offset="95%" stopColor="#ef4444" stopOpacity={0.03} />
							</linearGradient>
						</defs>
						<CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#262626" />
						<XAxis
							dataKey="label"
							tickLine={false}
							axisLine={false}
							tickMargin={12}
							minTickGap={28}
							tick={{ fill: "#737373", fontSize: 12 }}
						/>
						<YAxis
							tickLine={false}
							axisLine={false}
							allowDecimals={false}
							width={30}
							tick={{ fill: "#737373", fontSize: 12 }}
						/>
						<ChartTooltip
							labelClassName="min-w-42"
							cursor={{ stroke: "#525252", strokeDasharray: "4 4" }}
							content={<ChartTooltipContent labelFormatter={(_, payload) => payload[0]?.payload?.label} />}
						/>
						{hasExpired &&
							<Area type="monotone"
								dataKey="expired"
								stackId="1"
								stroke="#f59e0b"
								strokeWidth={2}
								fill="url(#link-expired-fill)"
								dot={false}
								activeDot={{ r: 4, fill: "#f59e0b", stroke: "#fef3c7", strokeWidth: 2 }} />}

						{hasWrongPassword &&
							<Area type="monotone"
								dataKey="wrong_password"
								stackId="1"
								stroke="#ef4444"
								strokeWidth={2}
								fill="url(#link-wrong-password-fill)"
								dot={false}
								activeDot={{ r: 4, fill: "#ef4444", stroke: "#fee2e2", strokeWidth: 2 }} />}

						{hasSuccess &&
							<Area
								type="monotone"
								dataKey="success"
								stackId="1"
								stroke="#22c55e"
								strokeWidth={2}
								fill="url(#link-success-fill)"
								dot={false}
								activeDot={{ r: 4, fill: "#22c55e", stroke: "#dcfce7", strokeWidth: 2 }} />}
					</AreaChart>
				</ChartContainer>
			)}
		</article>
	)
}
