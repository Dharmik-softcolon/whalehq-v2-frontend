// frontend/components/dashboard/OpenTrades.tsx
import { X, TrendingUp, TrendingDown, Target, Shield } from "lucide-react";
import { cn, formatCurrency, pnlColor, pnlBg } from "@/lib/utils";

interface Trade {
    trade_id: string;
    symbol: string;
    direction: string;
    entry_price: number;
    stop_loss: number;
    target_1: number;
    quantity: number;
    unrealized_pnl: number;
}

interface Props {
    trades: Trade[];
    onClose: (id: string) => void;
}

export default function OpenTrades({ trades, onClose }: Props) {
    return (
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-800 flex items-center justify-between">
                <h2 className="text-white font-semibold">Open Positions</h2>
                <span className={cn(
                    "text-xs px-2 py-0.5 rounded-full border",
                    trades.length > 0
                        ? "bg-blue-900/40 text-blue-400 border-blue-800"
                        : "bg-gray-800 text-gray-500 border-gray-700",
                )}>
          {trades.length} active
        </span>
            </div>

            <div className="p-4 space-y-3">
                {trades.length === 0 ? (
                    <div className="text-center py-10 text-gray-500">
                        <TrendingUp className="h-10 w-10 mx-auto mb-2 opacity-30" />
                        <p>No open positions</p>
                    </div>
                ) : (
                    trades.map((t) => (
                        <TradeCard key={t.trade_id} trade={t} onClose={onClose} />
                    ))
                )}
            </div>
        </div>
    );
}

function TradeCard({ trade: t, onClose }: { trade: Trade; onClose: (id: string) => void }) {
    const isLong   = t.direction === "LONG";
    const Icon     = isLong ? TrendingUp : TrendingDown;
    const stopDist = Math.abs(t.entry_price - t.stop_loss);
    const rr       = stopDist > 0
        ? (Math.abs(t.target_1 - t.entry_price) / stopDist).toFixed(1)
        : "—";

    return (
        <div className={cn(
            "border rounded-xl p-4 space-y-3",
            pnlBg(t.unrealized_pnl),
        )}>
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className={cn(
                        "p-2 rounded-lg",
                        isLong ? "bg-green-900/50" : "bg-red-900/50",
                    )}>
                        <Icon className={cn("h-4 w-4", isLong ? "text-green-400" : "text-red-400")} />
                    </div>
                    <div>
                        <p className="text-white font-semibold">{t.symbol.replace("-EQ", "")}</p>
                        <p className={cn("text-xs font-medium", isLong ? "text-green-400" : "text-red-400")}>
                            {t.direction} — {t.quantity} qty
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <div className="text-right">
                        <p className={cn("font-bold", pnlColor(t.unrealized_pnl))}>
                            {formatCurrency(t.unrealized_pnl)}
                        </p>
                        <p className="text-gray-500 text-xs">unrealized</p>
                    </div>
                    <button
                        onClick={() => onClose(t.trade_id)}
                        className="p-1.5 rounded-lg bg-gray-700 hover:bg-red-900/50
                       text-gray-400 hover:text-red-400 transition"
                        title="Manual close"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-xs">
                <div className="bg-gray-900/60 rounded-lg p-2 text-center">
                    <p className="text-gray-500 mb-0.5">Entry</p>
                    <p className="text-white font-mono font-medium">₹{t.entry_price.toFixed(2)}</p>
                </div>
                <div className="bg-red-900/20 rounded-lg p-2 text-center">
                    <div className="flex items-center justify-center gap-1 text-gray-500 mb-0.5">
                        <Shield className="h-2.5 w-2.5" />
                        <span>Stop</span>
                    </div>
                    <p className="text-red-400 font-mono font-medium">₹{t.stop_loss.toFixed(2)}</p>
                </div>
                <div className="bg-green-900/20 rounded-lg p-2 text-center">
                    <div className="flex items-center justify-center gap-1 text-gray-500 mb-0.5">
                        <Target className="h-2.5 w-2.5" />
                        <span>Target (1:{rr})</span>
                    </div>
                    <p className="text-green-400 font-mono font-medium">₹{t.target_1.toFixed(2)}</p>
                </div>
            </div>
        </div>
    );
}