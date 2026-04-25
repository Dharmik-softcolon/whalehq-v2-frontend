// frontend/app/dashboard/analytics/performance/page.tsx
"use client";
import { useApi } from "@/hooks/useApi";
import { api } from "@/lib/api";
import { cn, formatCurrency } from "@/lib/utils";
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, Cell,
} from "recharts";

const fetchStocks      = () => api.get("/api/performance/stocks").then(r => r.data);
const fetchSignalTypes = () => api.get("/api/performance/signal-types").then(r => r.data);
const fetchTimeOfDay   = () => api.get("/api/performance/time-of-day").then(r => r.data);
const fetchScoreBkts   = () => api.get("/api/performance/score-buckets").then(r => r.data);

export default function PerformancePage() {
    const { data: stocks      } = useApi(fetchStocks,      60000);
    const { data: signalTypes } = useApi(fetchSignalTypes, 60000);
    const { data: timeOfDay   } = useApi(fetchTimeOfDay,   60000);
    const { data: scoreBkts   } = useApi(fetchScoreBkts,   60000);

    return (
        <div className="p-6 space-y-8">
            <h1 className="text-2xl font-bold text-white">Deep Performance Analytics</h1>

            {/* ── Stock Performance ──────────────────────────────────── */}
            <Section title="Performance by Stock">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                        <tr className="text-gray-500 text-xs border-b border-gray-800">
                            {["Symbol","Trades","Wins","Losses","Win %","Total P&L","Avg P&L"].map(h => (
                                <th key={h} className="text-left px-4 py-3">{h}</th>
                            ))}
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800">
                        {(stocks ?? []).map((s: any) => (
                            <tr key={s.symbol} className="hover:bg-gray-800/40">
                                <td className="px-4 py-3 text-white font-medium">
                                    {s.symbol.replace("-EQ","")}
                                </td>
                                <td className="px-4 py-3 text-gray-300">{s.total}</td>
                                <td className="px-4 py-3 text-green-400">{s.wins}</td>
                                <td className="px-4 py-3 text-red-400">{s.losses}</td>
                                <td className="px-4 py-3">
                                    <WinRateBadge rate={s.win_rate} />
                                </td>
                                <td className={cn("px-4 py-3 font-semibold",
                                    s.total_pnl >= 0 ? "text-green-400" : "text-red-400")}>
                                    {formatCurrency(s.total_pnl)}
                                </td>
                                <td className={cn("px-4 py-3",
                                    s.avg_pnl >= 0 ? "text-green-400" : "text-red-400")}>
                                    {formatCurrency(s.avg_pnl)}
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </Section>

            <div className="grid grid-cols-12 gap-6">
                {/* ── Signal Type Performance ──────────────────────────── */}
                <div className="col-span-12 lg:col-span-4">
                    <Section title="Signal Type Performance">
                        <div className="space-y-3">
                            {(signalTypes ?? []).map((s: any) => (
                                <div key={s.signal_type}
                                     className="bg-gray-800 rounded-lg p-3">
                                    <div className="flex justify-between mb-2">
                                        <span className="text-white font-medium">Type {s.signal_type}</span>
                                        <WinRateBadge rate={s.win_rate} />
                                    </div>
                                    <div className="flex justify-between text-sm text-gray-400">
                                        <span>{s.total} trades</span>
                                        <span className={cn(
                                            s.total_pnl >= 0 ? "text-green-400" : "text-red-400"
                                        )}>
                      {formatCurrency(s.total_pnl)}
                    </span>
                                    </div>
                                    <div className="mt-2 h-1.5 bg-gray-700 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-blue-500 rounded-full"
                                            style={{ width: `${s.win_rate}%` }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Section>
                </div>

                {/* ── Time of Day ──────────────────────────────────────── */}
                <div className="col-span-12 lg:col-span-8">
                    <Section title="Best Trading Hours">
                        <ResponsiveContainer width="100%" height={220}>
                            <BarChart data={timeOfDay ?? []}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
                                <XAxis
                                    dataKey="hour"
                                    tick={{ fill: "#6b7280", fontSize: 11 }}
                                    tickFormatter={h => `${h}:00`}
                                />
                                <YAxis
                                    tick={{ fill: "#6b7280", fontSize: 11 }}
                                    tickFormatter={v => `${v}%`}
                                />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: "#111827",
                                        border: "1px solid #374151",
                                        borderRadius: 8,
                                    }}
                                    formatter={(v: any) => [`${v}%`, "Win Rate"]}
                                    labelFormatter={h => `${h}:00 IST`}
                                />
                                <Bar dataKey="win_rate" radius={[4, 4, 0, 0]}>
                                    {(timeOfDay ?? []).map((d: any, i: number) => (
                                        <Cell
                                            key={i}
                                            fill={
                                                d.win_rate >= 70 ? "#22c55e" :
                                                    d.win_rate >= 55 ? "#eab308" : "#ef4444"
                                            }
                                        />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </Section>
                </div>

                {/* ── Score Buckets ─────────────────────────────────────── */}
                <div className="col-span-12">
                    <Section title="Signal Score vs Actual Win Rate">
                        <div className="grid grid-cols-5 gap-4">
                            {(scoreBkts ?? []).map((b: any) => (
                                <div key={b.score_range}
                                     className="bg-gray-800 rounded-xl p-4 text-center">
                                    <p className="text-gray-400 text-xs mb-1">Score {b.score_range}</p>
                                    <p className={cn(
                                        "text-2xl font-bold",
                                        b.win_rate >= 70 ? "text-green-400" :
                                            b.win_rate >= 55 ? "text-yellow-400" : "text-red-400",
                                    )}>
                                        {b.win_rate.toFixed(0)}%
                                    </p>
                                    <p className="text-gray-500 text-xs mt-1">{b.total} trades</p>
                                    <p className={cn(
                                        "text-sm font-medium mt-1",
                                        b.pnl >= 0 ? "text-green-400" : "text-red-400",
                                    )}>
                                        {formatCurrency(b.pnl)}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </Section>
                </div>
            </div>
        </div>
    );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-800">
                <h2 className="text-white font-semibold">{title}</h2>
            </div>
            <div className="p-5">{children}</div>
        </div>
    );
}

function WinRateBadge({ rate }: { rate: number }) {
    const color =
        rate >= 70 ? "bg-green-900/40 text-green-400 border-green-800" :
            rate >= 55 ? "bg-yellow-900/40 text-yellow-400 border-yellow-800" :
                "bg-red-900/40 text-red-400 border-red-800";
    return (
        <span className={cn("text-xs px-2 py-0.5 rounded-full border font-semibold", color)}>
      {rate.toFixed(1)}%
    </span>
    );
}