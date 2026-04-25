// frontend/hooks/useApi.ts
import { useState, useEffect, useCallback } from "react";

export function useApi<T>(
    fetcher: () => Promise<T>,
    interval?: number,
) {
    const [data, setData]     = useState<T | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError]   = useState<string>("");

    const fetch = useCallback(async () => {
        try {
            const result = await fetcher();
            setData(result);
            setError("");
        } catch (e: any) {
            setError(e.message || "Fetch failed");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetch();
        if (!interval) return;
        const id = setInterval(fetch, interval);
        return () => clearInterval(id);
    }, [fetch, interval]);

    return { data, loading, error, refetch: fetch };
}