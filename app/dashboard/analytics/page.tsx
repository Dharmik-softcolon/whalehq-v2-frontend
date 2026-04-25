// frontend/app/dashboard/analytics/page.tsx
"use client";
import { analyticsApi } from "@/lib/api";
import { useApi } from "@/hooks/useApi";
import { formatCurrency, pnlColor, cn } from "@/lib/utils";
import {
    AreaChart, Area, BarChart, Bar,
    XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer, Cell, ReferenceLine,
} from "recharts";

export default function AnalyticsPage() {
    const { data: summary } = useApi(() => analyticsApi.summary(), 30000);
    const { data: daily   } = useApi(() => analyticsApi.daily(30), 60000);

    const dailyReversed = [...(daily ?? [])].reverse();

    // Cumulative P&L
    let running = 0;
    const cumulativeData = dailyReversed.map((d: any) => {
        running += d.net_pnl;
        return { ...d, cumulative: running };
    });

    return (
        <div className="p-6 space-y-6">
            <h1 className="text-2xl font-bold text-white">Analytics</h1>

            {/* Summary cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: "Total Trades",  value: summary?.total_trades ?? 0 },
                    { label: "Win Rate",      value: `${summary?.win_rate ?? 0}%`,
                        color: summary?.win_rate >= 60 ? "text-green-400" : "text-red-400" },
                    { label: "Net P&L",       value: formatCurrency(summary?.net_pnl ?? 0),
                        color: pnlColor(summary?.net_pnl ?? 0) },
                    { label: "Avg Win",       value: formatCurrency(summary?.avg_win ?? 0),
                        color: "text-green-400" },
                ].map((c) => (
                    <div key={c.label}
                         className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                        <p className="text-gray-500 text-xs mb-1">{c.label}</p>
                        <p className={cn("text-2xl font-bold", c.color ?? "text-white")}>
                            {c.value}
                        </p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-12 gap-6">
                {/* Cumulative P&L */}
                <div className="col-span-12 lg:col-span-8 bg-gray-900 border border-gray-800 rounded-xl p-5">
                    <h3 className="text-white font-semibold mb-4">Cumulative P&L (30 days)</h3>
                    <ResponsiveContainer width="100%" height={260}>
                        <AreaChart data={cumulativeData}>
                            <defs>
                                <linearGradient id="pnlGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%"  stopColor="#3b82f6" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}   />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                            <XAxis dataKey="date" tick={{ fill: "#6b7280", fontSize: 11 }}
                                   tickFormatter={(v) => v.slice(5)} />
                            <YAxis tick={{ fill: "#6b7280", fontSize: 11 }}
                                   tickFormatter={(v) => `₹${v.toLocaleString("en-IN")}`} />
                            <Tooltip
                                contentStyle={{ backgroundColor: "#111827", border: "1px solid #374151", borderRadius: 8 }}
                                labelStyle={{ color: "#9ca3af" }}
                                formatter={(v: any) => [formatCurrency(v), "Cumulative P&L"]}
                            />
                            <ReferenceLine y={0} stroke="#374151" />
                            <Area
                                type="monotone" dataKey="cumulative"
                                stroke="#3b82f6" strokeWidth={2}
                                fill="url(#pnlGrad)"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                {/* Win/Loss ratio */}
                <div className="col-span-12 lg:col-span-4 bg-gray-900 border border-gray-800 rounded-xl p-5">
                    <h3 className="text-white font-semibold mb-4">Win vs Loss</h3>
                    <div className="space-y-4">
                        <div>
                            <div className="flex justify-between text-sm mb-1.5">
                                <span className="text-green-400">Wins</span>
                                <span className="text-green-400">{summary?.wins ?? 0}</span>
                            </div>
                            <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-green-500 rounded-full"
                                    style={{
                                        width: `${summary?.win_rate ?? 0}%`,
                                    }}
                                />
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between text-sm mb-1.5">
                                <span className="text-red-400">Losses</span>
                                <span className="text-red-400">{summary?.losses ?? 0}</span>
                            </div>
                            <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-red-500 rounded-full"
                                    style={{
                                        width: `${100 - (summary?.win_rate ?? 0)}%`,
                                    }}
                                />
                            </div>
                        </div>
                        <div className="pt-4 border-t border-gray-800 space-y-3">
                            <Stat label="Avg Win"  value={formatCurrency(summary?.avg_win  ?? 0)} color="text-green-400" />
                            <Stat label="Avg Loss" value={formatCurrency(summary?.avg_loss ?? 0)} color="text-red-400"   />
                            <Stat label="Profit Factor"
                                  value={(Math.abs((summary?.avg_win ?? 1) / (summary?.avg_loss || -1))).toFixed(2)}
                                  color="text-blue-400"
                            />
                        </div>
                    </div>
                </div>

                {/* Daily P&L bars */}
                <div className="col-span-12 bg-gray-900 border border-gray-800 rounded-xl p-5">
                    <h3 className="text-white font-semibold mb-4">Daily P&L</h3>
                    <ResponsiveContainer width="100%" height={200}>
                        <BarChart data={dailyReversed}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                            <XAxis dataKey="date" tick={{ fill: "#6b7280", fontSize: 11 }}
                                   tickFormatter={(v) => v.slice(5)} />
                            <YAxis tick={{ fill: "#6b7280", fontSize: 11 }}
                                   tickFormatter={(v) => `₹${v}`} />
                            <Tooltip
                                contentStyle={{ backgroundColor: "#111827", border: "1px solid #374151", borderRadius: 8 }}
                                formatter={(v: any) => [formatCurrency(v), "Net P&L"]}
                            />
                            <ReferenceLine y={0} stroke="#374151" />
                            <Bar dataKey="net_pnl" radius={[4, 4, 0, 0]}>
                                {dailyReversed.map((d: any, i: number) => (
                                    <Cell key={i} fill={d.net_pnl >= 0 ? "#22c55e" : "#ef4444"} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}

function Stat({ label, value, color }: { label: string; value: string; color: string }) {
    return (
        <div className="flex justify-between items-center">
            <span className="text-gray-400 text-sm">{label}</span>
            <span className={cn("font-semibold text-sm", color)}>{value}</span>
        </div>
    );
}