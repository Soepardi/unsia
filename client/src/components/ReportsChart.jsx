import * as React from "react"
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart"

const chartConfig = {
    resolved: {
        label: "Terselesaikan",
        color: "hsl(142, 76%, 36%)",
    },
    pending: {
        label: "Menunggu",
        color: "hsl(47, 96%, 53%)",
    },
    inProgress: {
        label: "Sedang Diproses",
        color: "hsl(221, 83%, 53%)",
    },
}

export function ReportsChart({ reports = [] }) {
    const [timeRange, setTimeRange] = React.useState("weekly")

    // Process reports data based on time range
    const chartData = React.useMemo(() => {
        const data = [];
        const today = new Date();

        if (timeRange === "weekly") {
            // Last 7 days
            for (let i = 6; i >= 0; i--) {
                const date = new Date(today);
                date.setDate(date.getDate() - i);
                const dateStr = date.toISOString().split('T')[0];

                const dayReports = reports.filter(r => {
                    const reportDate = new Date(r.createdAt).toISOString().split('T')[0];
                    return reportDate === dateStr;
                });

                data.push({
                    date: dateStr,
                    label: date.toLocaleDateString("id-ID", { weekday: "short", day: "numeric" }),
                    resolved: dayReports.filter(r => r.status === 'Resolved').length,
                    pending: dayReports.filter(r => r.status === 'Reported' || r.status === 'Pending').length,
                    inProgress: dayReports.filter(r => r.status === 'In Progress').length,
                });
            }
        } else if (timeRange === "monthly") {
            // Last 4 weeks
            for (let i = 3; i >= 0; i--) {
                const weekStart = new Date(today);
                weekStart.setDate(weekStart.getDate() - (i * 7) - 6);
                const weekEnd = new Date(today);
                weekEnd.setDate(weekEnd.getDate() - (i * 7));

                const weekReports = reports.filter(r => {
                    const reportDate = new Date(r.createdAt);
                    return reportDate >= weekStart && reportDate <= weekEnd;
                });

                data.push({
                    date: weekEnd.toISOString().split('T')[0],
                    label: `Minggu ${4 - i}`,
                    resolved: weekReports.filter(r => r.status === 'Resolved').length,
                    pending: weekReports.filter(r => r.status === 'Reported' || r.status === 'Pending').length,
                    inProgress: weekReports.filter(r => r.status === 'In Progress').length,
                });
            }
        } else {
            // Last 12 months
            for (let i = 11; i >= 0; i--) {
                const monthDate = new Date(today.getFullYear(), today.getMonth() - i, 1);
                const monthEnd = new Date(today.getFullYear(), today.getMonth() - i + 1, 0);

                const monthReports = reports.filter(r => {
                    const reportDate = new Date(r.createdAt);
                    return reportDate >= monthDate && reportDate <= monthEnd;
                });

                data.push({
                    date: monthDate.toISOString().split('T')[0],
                    label: monthDate.toLocaleDateString("id-ID", { month: "short" }),
                    resolved: monthReports.filter(r => r.status === 'Resolved').length,
                    pending: monthReports.filter(r => r.status === 'Reported' || r.status === 'Pending').length,
                    inProgress: monthReports.filter(r => r.status === 'In Progress').length,
                });
            }
        }

        return data;
    }, [reports, timeRange]);

    const [activeChart, setActiveChart] = React.useState("resolved")

    const total = React.useMemo(
        () => ({
            resolved: reports.filter(r => r.status === 'Resolved').length,
            pending: reports.filter(r => r.status === 'Reported' || r.status === 'Pending').length,
            inProgress: reports.filter(r => r.status === 'In Progress').length,
        }),
        [reports]
    )

    return (
        <Card className="rounded-[2rem] border-border/50">
            <CardHeader className="flex flex-col items-stretch border-b !p-0 sm:flex-row">
                <div className="flex flex-1 flex-col justify-center gap-1 px-6 py-5 sm:py-6">
                    <CardTitle>Statistik Laporan</CardTitle>
                    <CardDescription>
                        Menampilkan total laporan berdasarkan periode waktu
                    </CardDescription>
                </div>
                <div className="flex">
                    {["resolved", "pending", "inProgress"].map((key) => {
                        return (
                            <button
                                key={key}
                                data-active={activeChart === key}
                                className="data-[active=true]:bg-muted/50 flex flex-1 flex-col justify-center gap-1 border-t px-4 py-4 text-left even:border-l sm:border-t-0 sm:border-l sm:px-6 sm:py-6"
                                onClick={() => setActiveChart(key)}
                            >
                                <span className="text-muted-foreground text-xs">
                                    {chartConfig[key].label}
                                </span>
                                <span className="text-lg leading-none font-bold sm:text-2xl">
                                    {total[key].toLocaleString()}
                                </span>
                            </button>
                        )
                    })}
                </div>
            </CardHeader>
            <CardContent className="px-2 sm:p-6">
                {/* Time Range Selector */}
                <div className="flex gap-2 mb-4 justify-end">
                    <button
                        onClick={() => setTimeRange("weekly")}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${timeRange === "weekly"
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-muted-foreground hover:bg-muted/80"
                            }`}
                    >
                        Mingguan
                    </button>
                    <button
                        onClick={() => setTimeRange("monthly")}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${timeRange === "monthly"
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-muted-foreground hover:bg-muted/80"
                            }`}
                    >
                        Bulanan
                    </button>
                    <button
                        onClick={() => setTimeRange("yearly")}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${timeRange === "yearly"
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted text-muted-foreground hover:bg-muted/80"
                            }`}
                    >
                        Tahunan
                    </button>
                </div>

                <ChartContainer
                    config={chartConfig}
                    className="h-[300px] w-full"
                >
                    <LineChart
                        data={chartData}
                        margin={{
                            left: 12,
                            right: 12,
                            top: 12,
                            bottom: 12,
                        }}
                    >
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis
                            dataKey="label"
                            tickLine={false}
                            axisLine={false}
                            tickMargin={8}
                        />
                        <YAxis
                            tickLine={false}
                            axisLine={false}
                            tickMargin={8}
                        />
                        <ChartTooltip
                            content={
                                <ChartTooltipContent
                                    className="w-[180px]"
                                    labelFormatter={(value) => value}
                                />
                            }
                        />
                        <Line
                            dataKey={activeChart}
                            type="monotone"
                            stroke={chartConfig[activeChart].color}
                            strokeWidth={2}
                            dot={{
                                fill: chartConfig[activeChart].color,
                                r: 4,
                            }}
                            activeDot={{
                                r: 6,
                            }}
                        />
                    </LineChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}
