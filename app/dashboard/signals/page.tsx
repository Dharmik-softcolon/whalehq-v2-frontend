// frontend/app/dashboard/signals/page.tsx
"use client";
import { signalsApi } from "@/lib/api";
import { useApi } from "@/hooks/useApi";
import { cn, scoreColor } from "@/lib/utils";
import { CheckCircle, XCircle, MinusCircle } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export default function SignalsPage() {
    const { data: signals, loading } = useApi(() => signalsApi.list(200), 10000);

    const stats = {
        total:    (signals ?? []).length,
        traded:   (signals ?? []).filter((s: any) => s.traded).length,
        wins:     (signals ?? []).filter((s: any) => s.outcome === "WIN").length,
        losses:   (signals ?? []).filter((s: any) => s.outcome === "LOSS").length,
    };

    return (
        <div className="p-6 space-y-6">
            <h1 className="text-2xl font-bold text-white">Signal History</h1>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4">
                {[
                    { label: "Total Signals", value: stats.total },
                    { label: "Traded",        value: stats.traded },
                    { label: "Wins",          value: stats.wins, color: "text-green-400" },
                    { label: "Losses",        value: stats.losses, color: "text-red-400" },
                ].map((s) => (
                    <div key={s.label}
                         className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                        <p className="text-gray-500 text-xs mb-1">{s.label}</p>
                        <p className={cn("text-2xl font-bold", s.color ?? "text-white")}>{s.value}</p>
                    </div>
                ))}
            </div>

            {/* Table */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                        <tr className="text-gray-500 text-xs border-b border-gray-800">
                            {["Time","Symbol","Dir","Type","Score","Entry","SL",
                                "Target","DOM","Traded","Outcome","Reasons"]
                                .map((h) => (
                                    <th key={h} className="text-left px-4 py-3">{h}</th>
                                ))}
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800">
                        {loading && (
                            <tr><td colSpan={12} className="text-center py-8 text-gray-500">Loading...</td></tr>
                        )}
                        {(signals ?? []).map((s: any) => (
                            <SignalRow key={s.signal_id} signal={s} />
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

function SignalRow({ signal: s }: { signal: any }) {
    const OutcomeIcon =
        s.outcome === "WIN"  ? CheckCircle :
            s.outcome === "LOSS" ? XCircle     : MinusCircle;

    const outcomeColor =
        s.outcome === "WIN"  ? "text-green-400" :
            s.outcome === "LOSS" ? "text-red-400"   : "text-gray-600";

    return (
        <tr className="hover:bg-gray-800/40 transition align-top">
            <td className="px-4 py-3 text-gray-400 text-xs whitespace-nowrap">
                {s.timestamp
                    ? formatDistanceToNow(new Date(s.timestamp), { addSuffix: true })
                    : "—"}
            </td>
            <td className="px-4 py-3 text-white font-medium">
                {s.symbol?.replace("-EQ", "")}
            </td>
            <td className="px-4 py-3">
        <span className={cn(
            "text-xs font-bold",
            s.direction === "LONG" ? "text-green-400" : "text-red-400",
        )}>
          {s.direction}
        </span>
            </td>
            <td className="px-4 py-3 text-gray-400">T{s.signal_type}</td>
            <td className="px-4 py-3">
        <span className={cn("font-bold text-sm", scoreColor(s.score ?? 0))}>
          {s.score?.toFixed(0)}
        </span>
            </td>
            <td className="px-4 py-3 text-white font-mono text-xs">
                ₹{s.entry_price?.toFixed(2)}
            </td>
            <td className="px-4 py-3 text-red-400 font-mono text-xs">
                ₹{s.stop_loss?.toFixed(2)}
            </td>
            <td className="px-4 py-3 text-green-400 font-mono text-xs">
                ₹{s.target_1?.toFixed(2)}
            </td>
            <td className="px-4 py-3">
                {s.dom_confirmed ? (
                    <CheckCircle className="h-3.5 w-3.5 text-green-400" />
                ) : (
                    <XCircle className="h-3.5 w-3.5 text-gray-600" />
                )}
            </td>
            <td className="px-4 py-3">
                {s.traded ? (
                    <span className="text-xs bg-blue-900/40 text-blue-400 border border-blue-800 px-1.5 py-0.5 rounded">
            Traded
          </span>
                ) : (
                    <span className="text-xs text-gray-600">Skipped</span>
                )}
            </td>
            <td className="px-4 py-3">
                <OutcomeIcon className={cn("h-4 w-4", outcomeColor)} />
            </td>
            <td className="px-4 py-3 max-w-xs">
                <div className="space-y-0.5">
                    {(s.reasons ?? []).slice(0, 2).map((r: string, i: number) => (
                        <p key={i} className="text-gray-500 text-xs truncate">{r}</p>
                    ))}
                </div>
            </td>
        </tr>
    );
}