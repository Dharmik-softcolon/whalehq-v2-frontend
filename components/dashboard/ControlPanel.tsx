// frontend/components/dashboard/ControlPanel.tsx
"use client";
import { useState } from "react";
import { systemApi } from "@/lib/api";
import { AlertTriangle, Play, Square, Key, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface Props { onAction: () => void }

export default function ControlPanel({ onAction }: Props) {
    const [tokenInput, setTokenInput]   = useState("");
    const [showToken, setShowToken]     = useState(false);
    const [loading, setLoading]         = useState<string | null>(null);
    const [message, setMessage]         = useState<{ text: string; ok: boolean } | null>(null);

    async function run(label: string, fn: () => Promise<any>) {
        setLoading(label);
        setMessage(null);
        try {
            await fn();
            setMessage({ text: `${label} successful`, ok: true });
            onAction();
        } catch (e: any) {
            setMessage({ text: e.message ?? "Failed", ok: false });
        } finally {
            setLoading(null);
        }
    }

    return (
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-4">
            <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-yellow-400" />
                <h2 className="text-white font-semibold">Controls</h2>
            </div>

            {message && (
                <div className={cn(
                    "text-xs px-3 py-2 rounded-lg border",
                    message.ok
                        ? "bg-green-900/30 border-green-800 text-green-400"
                        : "bg-red-900/30 border-red-800 text-red-400",
                )}>
                    {message.text}
                </div>
            )}

            {/* Halt / Resume */}
            <div className="grid grid-cols-2 gap-2">
                <button
                    onClick={() => run("Halt", systemApi.halt)}
                    disabled={!!loading}
                    className="flex items-center justify-center gap-2 bg-red-900/40 hover:bg-red-900/70
                     border border-red-800 text-red-400 text-sm py-2.5 rounded-lg
                     disabled:opacity-50 transition"
                >
                    <Square className="h-3.5 w-3.5" />
                    {loading === "Halt" ? "..." : "Halt"}
                </button>
                <button
                    onClick={() => run("Resume", systemApi.resume)}
                    disabled={!!loading}
                    className="flex items-center justify-center gap-2 bg-green-900/40 hover:bg-green-900/70
                     border border-green-800 text-green-400 text-sm py-2.5 rounded-lg
                     disabled:opacity-50 transition"
                >
                    <Play className="h-3.5 w-3.5" />
                    {loading === "Resume" ? "..." : "Resume"}
                </button>
            </div>

            {/* Emergency close */}
            <button
                onClick={() => {
                    if (confirm("⚠️ This will close ALL open positions immediately. Continue?")) {
                        run("Emergency Close", systemApi.emergency);
                    }
                }}
                disabled={!!loading}
                className="w-full flex items-center justify-center gap-2
                   bg-red-700/30 hover:bg-red-700/60 border border-red-600
                   text-red-300 text-sm py-2.5 rounded-lg disabled:opacity-50 transition"
            >
                <AlertTriangle className="h-3.5 w-3.5" />
                {loading === "Emergency Close" ? "Closing..." : "Emergency Close All"}
            </button>

            {/* Zerodha token */}
            <div className="space-y-2">
                <button
                    onClick={() => setShowToken(!showToken)}
                    className="flex items-center gap-2 text-gray-400 hover:text-white text-xs transition"
                >
                    <Key className="h-3.5 w-3.5" />
                    {showToken ? "Hide" : "Set Zerodha Token"}
                </button>

                {showToken && (
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={tokenInput}
                            onChange={(e) => setTokenInput(e.target.value)}
                            placeholder="Paste access token..."
                            className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2
                         text-white text-xs placeholder-gray-600 focus:outline-none
                         focus:border-blue-500"
                        />
                        <button
                            onClick={() => run("Token", () => systemApi.setToken(tokenInput))}
                            disabled={!tokenInput || !!loading}
                            className="bg-blue-600 hover:bg-blue-700 text-white text-xs px-3 py-2
                         rounded-lg disabled:opacity-50 transition"
                        >
                            Set
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}