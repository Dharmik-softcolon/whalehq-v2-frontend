// frontend/app/dashboard/layout.tsx
"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import {
    LayoutDashboard, TrendingUp, Bell, BarChart2,
    LogOut, Wifi, WifiOff,PieChart
} from "lucide-react";
import { useWebSocket } from "@/hooks/useWebSocket";
import { cn } from "@/lib/utils";

const NAV = [
    { href: "/dashboard",                        label: "Dashboard",   icon: LayoutDashboard },
    { href: "/dashboard/trades",                 label: "Trades",      icon: TrendingUp      },
    { href: "/dashboard/signals",                label: "Signals",     icon: Bell            },
    { href: "/dashboard/analytics",              label: "Analytics",   icon: BarChart2       },
    { href: "/dashboard/analytics/performance",  label: "Performance", icon: PieChart        },
];

export default function DashboardLayout({
                                            children,
                                        }: {
    children: React.ReactNode;
}) {
    const pathname  = usePathname();
    const router    = useRouter();
    const { connected } = useWebSocket();

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) router.push("/");
    }, [router]);

    function logout() {
        localStorage.removeItem("token");
        router.push("/");
    }

    return (
        <div className="min-h-screen bg-gray-950 flex">
            {/* ── Sidebar ─────────────────────────────────────────── */}
            <aside className="w-60 bg-gray-900 border-r border-gray-800 flex flex-col fixed h-full z-10">
                {/* Logo */}
                <div className="p-5 border-b border-gray-800">
                    <div className="flex items-center gap-3">
                        <div className="bg-blue-600 p-2 rounded-lg">
                            <TrendingUp className="h-5 w-5 text-white" />
                        </div>
                        <div>
                            <p className="text-white font-bold text-sm">Order Flow</p>
                            <p className="text-gray-500 text-xs">Trading System</p>
                        </div>
                    </div>
                </div>

                {/* Nav */}
                <nav className="flex-1 p-4 space-y-1">
                    {NAV.map(({ href, label, icon: Icon }) => (
                        <Link
                            key={href}
                            href={href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition",
                                pathname === href
                                    ? "bg-blue-600 text-white"
                                    : "text-gray-400 hover:text-white hover:bg-gray-800",
                            )}
                        >
                            <Icon className="h-4 w-4" />
                            {label}
                        </Link>
                    ))}
                </nav>

                {/* Footer */}
                <div className="p-4 border-t border-gray-800 space-y-2">
                    <div className="flex items-center gap-2 px-3 py-2">
                        {connected ? (
                            <Wifi className="h-4 w-4 text-green-400" />
                        ) : (
                            <WifiOff className="h-4 w-4 text-red-400" />
                        )}
                        <span className={cn("text-xs", connected ? "text-green-400" : "text-red-400")}>
              {connected ? "Live Feed Active" : "Feed Disconnected"}
            </span>
                    </div>
                    <button
                        onClick={logout}
                        className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg
                       text-gray-400 hover:text-white hover:bg-gray-800 text-sm transition"
                    >
                        <LogOut className="h-4 w-4" />
                        Logout
                    </button>
                </div>
            </aside>

            {/* ── Main content ─────────────────────────────────────── */}
            <main className="ml-60 flex-1 overflow-auto">{children}</main>
        </div>
    );
}