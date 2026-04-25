// frontend/components/dashboard/RiskPanel.tsx
import { Shield, AlertTriangle, TrendingUp } from "lucide-react";
import { cn, formatCurrency, pnlColor } from "@/lib/utils";

interface Props { risk: any }

export default function RiskPanel({ risk }: Props) {
    if (!risk) return <RiskSkeleton />;

    const dailyPct   = risk.daily_pnl_pct ?? 0;
    const usedTrades = risk.trades_today ?? 0;
    const maxTrades  = 5;
    const budgetUsedPct = risk.capital > 0
        ? Math.abs(risk.daily_pnl) / (risk.capital * 0.03) * 100
        : 0;

    return (
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-5">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-blue-400" />
                    <h2 className="text-white font-semibold">Risk Manager</h2>
                </div>
                {risk.trading_halted && (
                    <span className="flex items-center gap-1 bg-red-900/40 border border-red-700
                           text-red-400 text-xs px-2 py-1 rounded-full">
            <AlertTriangle className="h-3 w-3" />
            HALTED
          </span>
                )}
            </div>

            {/* Daily P&L */}
            <div className="bg-gray-800 rounded-lg p-4">
                <p className="text-gray-400 text-xs mb-1">Daily P&L</p>
                <p className={cn("text-2xl font-bold", pnlColor(risk.daily_pnl))}>
                    {formatCurrency(risk.daily_pnl)}
                </p>
                <p className={cn("text-sm mt-0.5", pnlColor(dailyPct))}>
                    {dailyPct >= 0 ? "+" : ""}{dailyPct.toFixed(2)}%
                </p>
            </div>

            {/* Unrealized */}
            <div className="bg-gray-800 rounded-lg p-3 flex justify-between items-center">
                <span className="text-gray-400 text-sm">Unrealized</span>
                <span className={cn("font-semibold text-sm", pnlColor(risk.unrealized_pnl ?? 0))}>
          {formatCurrency(risk.unrealized_pnl ?? 0)}
        </span>
            </div>

            {/* Loss budget bar */}
            <div>
                <div className="flex justify-between text-xs text-gray-400 mb-1.5">
                    <span>Daily Loss Budget</span>
                    <span>{formatCurrency(risk.remaining_loss_budget ?? 0)} remaining</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div
                        className={cn("h-full rounded-full transition-all",
                            budgetUsedPct > 80 ? "bg-red-500" :
                                budgetUsedPct > 50 ? "bg-yellow-500" : "bg-green-500")}
                        style={{ width: `${Math.min(budgetUsedPct, 100)}%` }}
                    />
                </div>
            </div>

            {/* Trade counter */}
            <div>
                <div className="flex justify-between text-xs text-gray-400 mb-1.5">
                    <span>Trades Today</span>
                    <span>{usedTrades} / {maxTrades}</span>
                </div>
                <div className="flex gap-1">
                    {Array.from({ length: maxTrades }).map((_, i) => (
                        <div
                            key={i}
                            className={cn("flex-1 h-2 rounded-full",
                                i < usedTrades ? "bg-blue-500" : "bg-gray-700")}
                        />
                    ))}
                </div>
            </div>

            {/* Positions */}
            <div className="grid grid-cols-2 gap-3">
                <Stat label="Open Positions" value={risk.open_positions ?? 0} />
                <Stat label="Capital"        value={formatCurrency(risk.capital ?? 0)} />
            </div>

            {/* Open symbols */}
            {risk.open_symbols?.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                    {risk.open_symbols.map((s: string) => (
                        <span key={s}
                              className="bg-blue-900/40 border border-blue-700 text-blue-300
                         text-xs px-2 py-0.5 rounded-full">
              {s.replace("-EQ", "")}
            </span>
                    ))}
                </div>
            )}
        </div>
    );
}

function Stat({ label, value }: { label: string; value: any }) {
    return (
        <div className="bg-gray-800 rounded-lg p-3">
            <p className="text-gray-500 text-xs">{label}</p>
            <p className="text-white font-semibold text-sm mt-0.5">{value}</p>
        </div>
    );
}

function RiskSkeleton() {
    return (
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-4 animate-pulse">
            {[...Array(5)].map((_, i) => (
                <div key={i} className="h-10 bg-gray-800 rounded-lg" />
            ))}
        </div>
    );
}