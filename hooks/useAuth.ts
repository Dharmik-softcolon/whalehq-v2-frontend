// frontend/hooks/useAuth.ts
import { useState, useEffect } from "react";
import { authApi } from "@/lib/api";

export function useAuth() {
    const [token, setToken] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError]   = useState("");

    useEffect(() => {
        const saved = localStorage.getItem("token");
        if (saved) setToken(saved);
    }, []);

    async function login(password: string) {
        setLoading(true);
        setError("");
        try {
            const data = await authApi.login(password);
            localStorage.setItem("token", data.token);
            setToken(data.token);
            return true;
        } catch {
            setError("Invalid password");
            return false;
        } finally {
            setLoading(false);
        }
    }

    function logout() {
        localStorage.removeItem("token");
        setToken(null);
    }

    return { token, loading, error, login, logout, isLoggedIn: !!token };
}