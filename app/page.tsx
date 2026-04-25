// frontend/app/page.tsx  — Login
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { TrendingUp, Lock } from "lucide-react";

export default function LoginPage() {
    const [password, setPassword] = useState("");
    const { login, loading, error } = useAuth();
    const router = useRouter();

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        const ok = await login(password);
        if (ok) router.push("/dashboard");
    }

    return (
        <div className="min-h-screen bg-gray-950 flex items-center justify-center">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <div className="flex justify-center mb-4">
                        <div className="bg-blue-600 p-4 rounded-2xl">
                            <TrendingUp className="h-10 w-10 text-white" />
                        </div>
                    </div>
                    <h1 className="text-3xl font-bold text-white">Order Flow Trading</h1>
                    <p className="text-gray-400 mt-2">Institutional-grade market analysis</p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="bg-gray-900 border border-gray-800 rounded-2xl p-8 space-y-6"
                >
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-2">
                            Dashboard Password
                        </label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter password"
                                className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-4 py-3
                           text-white placeholder-gray-500 focus:outline-none
                           focus:border-blue-500 transition"
                            />
                        </div>
                    </div>

                    {error && (
                        <p className="text-red-400 text-sm bg-red-900/20 border border-red-800 rounded-lg px-3 py-2">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50
                       text-white font-semibold py-3 rounded-lg transition"
                    >
                        {loading ? "Signing in..." : "Sign In"}
                    </button>
                </form>
            </div>
        </div>
    );
}