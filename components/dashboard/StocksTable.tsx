// frontend/components/dashboard/StocksTable.tsx
import { ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface StockRow {
    symbol: string;
    display_name: string;
    tier: number;
    scan_depth: string;
    volume_ratio: number;
    delta_ratio: number;
    ltp: number;
    walls: any[];
}

interface Props { stocks: StockRow[] }

export default function StocksTable({ stocks }: Props) {
    return (
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-800 flex items-center justify-between">
                <h2 className="text-white font-semibold">Watchlist</h2>
                <span className="text-gray-500 text-sm">{stocks.length} symbols</span>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                    <tr className="text-gray-500 text-xs border-b border-gray-800">
                        <th className="text-left px-5 py-3">Symbol</th>
                        <th className="text-right px-4 py-3">LTP</th>
                        <th className="text-right px-4 py-3">Vol Ratio</th>
                        <th className="text-right px-4 py-3">Delta Ratio</th>
                        <th className="text-center px-4 py-3">Tier</th>
                        <th className="text-left px-4 py-3">DOM Walls</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                    {stocks.map((s) => (
                        <StockRow key={s.symbol} stock={s} />
                    ))}
                    {stocks.length === 0 && (
                        <tr>
                            <td colSpan={6} className="text-center text-gray-500 py-8">
                                No stock data available
                            </td>
                        </tr>
                    )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function StockRow({ stock: s }: { stock: StockRow }) {
    const volHigh   = s.volume_ratio >= 5;
    const deltaHigh = s.delta_ratio  >= 2;

    return (
        <tr className="hover:bg-gray-800/50 transition">
            <td className="px-5 py-3">
                <p className="text-white font-medium">{s.symbol.replace("-EQ", "")}</p>
                <p className="text-gray-500 text-xs">{s.display_name}</p>
            </td>
            <td className="text-right px-4 py-3 text-white font-mono">
                ₹{s.ltp?.toFixed(2) ?? "—"}
            </td>
            <td className="text-right px-4 py-3">
        <span className={cn(
            "font-mono font-medium",
            volHigh ? "text-yellow-400" : "text-gray-400",
        )}>
          {s.volume_ratio?.toFixed(1) ?? "—"}x
        </span>
            </td>
            <td className="text-right px-4 py-3">
        <span className={cn(
            "font-mono font-medium",
            deltaHigh ? "text-blue-400" : "text-gray-400",
        )}>
          {s.delta_ratio?.toFixed(1) ?? "—"}x
        </span>
            </td>
            <td className="text-center px-4 py-3">
                <TierBadge tier={s.tier} />
            </td>
            <td className="px-4 py-3">
                <div className="flex gap-1.5">
                    {s.walls?.slice(0, 2).map((w: any, i: number) => (
                        <span
                            key={i}
                            className={cn(
                                "text-xs px-1.5 py-0.5 rounded font-mono",
                                w.side === "ASK"
                                    ? "bg-red-900/40 text-red-400 border border-red-800"
                                    : "bg-green-900/40 text-green-400 border border-green-800",
                            )}
                        >
              {w.side === "ASK" ? "S" : "B"} {(w.size / 1000).toFixed(0)}K
            </span>
                    ))}
                </div>
            </td>
        </tr>
    );
}

function TierBadge({ tier }: { tier: number }) {
    const cfg = {
        1: "bg-blue-900/40 text-blue-400 border-blue-800",
        2: "bg-yellow-900/40 text-yellow-400 border-yellow-800",
        3: "bg-gray-800 text-gray-400 border-gray-700",
    }[tier] ?? "bg-gray-800 text-gray-400 border-gray-700";

    return (
        <span className={cn("text-xs px-2 py-0.5 rounded-full border", cfg)}>
      T{tier}
    </span>
    );
}