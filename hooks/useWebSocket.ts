// frontend/hooks/useWebSocket.ts
import { useEffect, useRef, useState, useCallback } from "react";

const WS_URL = process.env.NEXT_PUBLIC_WS_URL || "ws://localhost:3001";

export function useWebSocket() {
    const ws = useRef<WebSocket | null>(null);
    const [data, setData]       = useState<any>(null);
    const [connected, setConnected] = useState(false);

    const connect = useCallback(() => {
        if (ws.current?.readyState === WebSocket.OPEN) return;

        ws.current = new WebSocket(`${WS_URL}/ws/live`);

        ws.current.onopen  = () => setConnected(true);
        ws.current.onclose = () => {
            setConnected(false);
            setTimeout(connect, 3000);           // auto-reconnect
        };
        ws.current.onerror = () => ws.current?.close();
        ws.current.onmessage = (e) => {
            try { setData(JSON.parse(e.data)); } catch {}
        };
    }, []);

    useEffect(() => {
        connect();
        return () => ws.current?.close();
    }, [connect]);

    return { data, connected };
}