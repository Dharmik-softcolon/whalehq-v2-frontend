// frontend/components/dashboard/StatusBar.tsx
import { Activity, Clock, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
    status: any;
    connected: boolean;
    wsData: any;
}

export default function StatusBar({ status, connected, wsData }: Props) {
    const time = wsData?.ts ?? new Date().toLocaleTimeString("en-IN");
    const bias = status?.index_bias ?? "NEUTRAL";

    const biasConfig = {
        BULLISH:  { color: "text-green-400", icon: TrendingUp,  label: "Bullish" },
        BEARISH:  { color: "text-red-400",   icon: TrendingDown, label: "Bearish" },
        NEUTRAL:  { color: "text-gray-400",  icon: Minus,        label: "Neutral" },
    }[bias] ?? { color: "text-gray-400", icon: Minus, label: "Neutral" };

    const BiasIcon = biasConfig.icon;

    return (
        <div className="flex items-center justify-between bg-gray-900 border border-gray-800 rounded-xl px-5 py-3">
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                    <div className={cn("h-2 w-2 rounded-full animate-pulse",
                        connected ? "bg-green-400" : "bg-red-400")} />
                    <span className="text-sm text-gray-400">
            {connected ? "Live" : "Disconnected"}
          </span>
                </div>

                <div className="flex items-center gap-2 text-gray-400">
                    <Clock className="h-4 w-4" />
                    <span className="text-sm font-mono">{time} IST</span>
                </div>

                <div className={cn("flex items-center gap-1.5 text-sm font-medium", biasConfig.color)}>
                    <BiasIcon className="h-4 w-4" />
                    <span>NIFTY {biasConfig.label}</span>
                </div>
            </div>

            <div className="flex items-center gap-4 text-sm">
        <span className="text-gray-500">
          Zerodha:
          <span className={cn("ml-1 font-medium",
              status?.zerodha?.connected ? "text-green-400" : "text-red-400")}>
            {status?.zerodha?.connected ? "Connected" : "Disconnected"}
          </span>
        </span>
                <span className="text-gray-500">
          TrueData:
          <span className={cn("ml-1 font-medium",
              status?.truedata?.connected ? "text-green-400" : "text-red-400")}>
            {status?.truedata?.connected ? "Connected" : "Disconnected"}
          </span>
        </span>
            </div>
        </div>
    );
}