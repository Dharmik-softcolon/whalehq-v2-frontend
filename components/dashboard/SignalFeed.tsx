// frontend/components/dashboard/SignalFeed.tsx
"use client";
import { useApi } from "@/hooks/useApi";
import { signalsApi } from "@/lib/api";
import { Bell, CheckCircle, XCircle, Clock } from "lucide-react";
import { cn, scoreColor } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";

export default function SignalFeed() {
    const { data: signals } = useApi(() => signalsApi.list(20), 5000);

    return (
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-800 flex items-center gap-2">
                <Bell className="h-4 w-4 text-blue-400" />
                <h2 className="text-white font-semibold">Recent Signals</h2>
            </div>

            <div className="divide-y divide-gray-800 max-h-80 overflow-y-auto">
                {(signals ?? []).slice(0, 15).map((s: any) => (
                    <SignalRow key={s.signal_id} signal={s} />
                ))}
                {(!signals || signals.length === 0) && (
                    <div className="text-center py-8 text-gray-500 text-sm">
                        No signals yet
                    </div>
                )}
            </div>
        </div>
    );
}

function SignalRow({ signal: s }: { signal: any }) {
    const isLong  = s.direction === "LONG";
    const outcome = s.outcome;

    const OutcomeIcon =
        outcome === "WIN"  ? CheckCircle :
            outcome === "LOSS" ? XCircle     : Clock;

    const outcomeColor =
        outcome === "WIN"  ? "text-green-400" :
            outcome === "LOSS" ? "text-red-400"   : "text-gray-400";

    return (
        <div className="px-4 py-3 flex items-center justify-between hover:bg-gray-800/40 transition">
            <div className="flex items-center gap-3">
                <div className={cn(
                    "w-1.5 h-8 rounded-full",
                    isLong ? "bg-green-500" : "bg-red-500",
                )} />
                <div>
                    <div className="flex items-center gap-2">
            <span className="text-white text-sm font-medium">
              {s.symbol?.replace("-EQ", "")}
            </span>
                        <span className={cn(
                            "text-xs font-semibold",
                            isLong ? "text-green-400" : "text-red-400",
                        )}>
              {s.direction}
            </span>
                        <span className="text-xs text-gray-600">T{s.signal_type}</span>
                    </div>
                    <p className="text-gray-500 text-xs">
                        ₹{s.entry_price?.toFixed(2)} •{" "}
                        {s.timestamp
                            ? formatDistanceToNow(new Date(s.timestamp), { addSuffix: true })
                            : ""}
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-2">
        <span className={cn("text-xs font-bold", scoreColor(s.score ?? 0))}>
          {s.score?.toFixed(0)}
        </span>
                <OutcomeIcon className={cn("h-4 w-4", outcomeColor)} />
            </div>
        </div>
    );
}