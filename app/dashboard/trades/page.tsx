// frontend/app/dashboard/trades/page.tsx
"use client";
import { tradesApi } from "@/lib/api";
import { useApi } from "@/hooks/useApi";
import { cn, formatCurrency, pnlColor } from "@/lib/utils";
import { CheckCircle, XCircle, Clock, Filter } from "lucide-react";
import { useState } from "react";

export default function TradesPage() {
    const [filter, setFilter] = useState<"ALL" | "OPEN" | "CLOSED">("ALL");
    const { data: trades, loading } = useApi(() => tradesApi.list(200), 10000);

    const filtered = (trades ?? []).filter((t: any) => {
        if (filter === "OPEN")   return t.status === "OPEN";
        if (filter === "CLOSED") return t.status === "CLOSED";
        return true;
    });

    const totalPnl = (trades ?? [])
        .filter((t: any) => t.status === "CLOSED")
        .reduce((sum: number, t: any) => sum + (t.pnl ?? 0), 0);

    const wins   = (trades ?? []).filter((t: any) => t.pnl > 0).length;
    const losses = (trades ?? []).filter((t: any) => t.pnl < 0).length;
    const total  = wins + losses;
    const wr     = total > 0 ? (wins / total * 100).toFixed(1) : "0.0";

    return (
        <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-white">Trade History</h1>
                <div className="flex items-center gap-2">
                    {(["ALL", "OPEN", "CLOSED"] as const).map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={cn(
                                "px-3 py-1.5 rounded-lg text-sm font-medium transition",
                                filter === f
                                    ? "bg-blue-600 text-white"
                                    : "bg-gray-800 text-gray-400 hover:text-white",
                            )}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-4 gap-4">
                {[
                    { label: "Total Trades", value: total },
                    { label: "Win Rate",     value: `${wr}%` },
                    { label: "Net P&L",      value: formatCurrency(totalPnl), color: pnlColor(totalPnl) },
                    { label: "Wins / Losses",value: `${wins} / ${losses}` },
                ].map((stat) => (
                    <div key={stat.label}
                         className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                        <p className="text-gray-500 text-xs mb-1">{stat.label}</p>
                        <p className={cn("text-xl font-bold text-white", stat.color)}>
                            {stat.value}
                        </p>
                    </div>
                ))}
            </div>

            {/* Table */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                        <tr className="text-gray-500 text-xs border-b border-gray-800">
                            {["Trade ID","Date","Symbol","Direction","Entry","Exit",
                                "Stop","Target","Qty","P&L","Score","Exit Reason","Status"]
                                .map((h) => (
                                    <th key={h} className="text-left px-4 py-3 whitespace-nowrap">{h}</th>
                                ))}
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800">
                        {loading && (
                            <tr>
                                <td colSpan={13} className="text-center py-10 text-gray-500">
                                    Loading...
                                </td>
                            </tr>
                        )}
                        {filtered.map((t: any) => (
                            <TradeRow key={t.trade_id} trade={t} />
                        ))}
                        {!loading && filtered.length === 0 && (
                            <tr>
                                <td colSpan={13} className="text-center py-10 text-gray-500">
                                    No trades found
                                </td>
                            </tr>
                        )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

function TradeRow({ trade: t }: { trade: any }) {
    const StatusIcon =
        t.status === "CLOSED" && t.pnl > 0 ? CheckCircle :
            t.status === "CLOSED" && t.pnl < 0 ? XCircle     : Clock;

    const statusColor =
        t.status === "CLOSED" && t.pnl > 0 ? "text-green-400" :
            t.status === "CLOSED" && t.pnl < 0 ? "text-red-400"   : "text-blue-400";

    return (
        <tr className="hover:bg-gray-800/40 transition">
            <td className="px-4 py-3">
                <span className="font-mono text-xs text-gray-400">{t.trade_id.slice(-8)}</span>
            </td>
            <td className="px-4 py-3 text-gray-400 whitespace-nowrap">{t.date}</td>
            <td className="px-4 py-3 text-white font-medium">{t.symbol?.replace("-EQ", "")}</td>
            <td className="px-4 py-3">
        <span className={cn(
            "text-xs font-semibold px-2 py-0.5 rounded-full",
            t.direction === "LONG"
                ? "bg-green-900/40 text-green-400"
                : "bg-red-900/40 text-red-400",
        )}>
          {t.direction}
        </span>
            </td>
            <td className="px-4 py-3 text-white font-mono">₹{t.entry_price?.toFixed(2)}</td>
            <td className="px-4 py-3 text-white font-mono">
                {t.exit_price ? `₹${t.exit_price.toFixed(2)}` : "—"}
            </td>
            <td className="px-4 py-3 text-red-400 font-mono">₹{t.stop_loss?.toFixed(2)}</td>
            <td className="px-4 py-3 text-green-400 font-mono">₹{t.target_1?.toFixed(2)}</td>
            <td className="px-4 py-3 text-gray-300">{t.quantity}</td>
            <td className="px-4 py-3">
                {t.pnl != null ? (
                    <span className={cn("font-semibold", pnlColor(t.pnl))}>
            {formatCurrency(t.pnl)}
          </span>
                ) : "—"}
            </td>
            <td className="px-4 py-3 text-gray-400">{t.signal_score?.toFixed(0) ?? "—"}</td>
            <td className="px-4 py-3">
                <span className="text-xs text-gray-400">{t.exit_reason ?? "—"}</span>
            </td>
            <td className="px-4 py-3">
                <StatusIcon className={cn("h-4 w-4", statusColor)} />
            </td>
        </tr>
    );
}