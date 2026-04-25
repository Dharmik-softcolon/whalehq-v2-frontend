// frontend/app/dashboard/page.tsx
"use client";
import { useEffect, useState } from "react";
import { systemApi, tradesApi } from "@/lib/api";
import { useWebSocket } from "@/hooks/useWebSocket";
import { useApi } from "@/hooks/useApi";
import StatusBar      from "@/components/dashboard/StatusBar";
import RiskPanel      from "@/components/dashboard/RiskPanel";
import StocksTable    from "@/components/dashboard/StocksTable";
import OpenTrades     from "@/components/dashboard/OpenTrades";
import SignalFeed     from "@/components/dashboard/SignalFeed";
import ControlPanel   from "@/components/dashboard/ControlPanel";

export default function DashboardPage() {
    const { data: wsData, connected } = useWebSocket();

    const { data: status, refetch: refetchStatus } =
        useApi(() => systemApi.status(), 5000);
    const { data: stocks, refetch: refetchStocks } =
        useApi(() => systemApi.stocks(), 10000);
    const { data: openTrades, refetch: refetchOpen } =
        useApi(() => tradesApi.open(), 3000);

    // Merge live WebSocket data into status
    const liveStatus = wsData?.risk ?? status?.risk;
    const liveStocks = wsData?.stocks ?? stocks;

    return (
        <div className="p-6 space-y-6">
            {/* Top bar */}
            <StatusBar
                status={status}
                connected={connected}
                wsData={wsData}
            />

            <div className="grid grid-cols-12 gap-6">
                {/* Risk panel — left */}
                <div className="col-span-12 lg:col-span-4">
                    <RiskPanel risk={liveStatus} />
                </div>

                {/* Open trades — right */}
                <div className="col-span-12 lg:col-span-8">
                    <OpenTrades
                        trades={openTrades ?? []}
                        onClose={async (id: string) => {
                            await tradesApi.close(id);
                            refetchOpen();
                            refetchStatus();
                        }}
                    />
                </div>

                {/* Stocks table */}
                <div className="col-span-12 lg:col-span-8">
                    <StocksTable stocks={liveStocks ?? []} />
                </div>

                {/* Signal feed + controls */}
                <div className="col-span-12 lg:col-span-4 space-y-6">
                    <SignalFeed />
                    <ControlPanel onAction={refetchStatus} />
                </div>
            </div>
        </div>
    );
}