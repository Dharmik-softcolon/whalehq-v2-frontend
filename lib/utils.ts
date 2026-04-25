// frontend/lib/utils.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function formatCurrency(val: number): string {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
    }).format(val);
}

export function formatNumber(val: number, decimals = 2): string {
    return val.toFixed(decimals);
}

export function pnlColor(val: number): string {
    return val >= 0 ? "text-green-400" : "text-red-400";
}

export function pnlBg(val: number): string {
    return val >= 0 ? "bg-green-900/30 border-green-700" : "bg-red-900/30 border-red-700";
}

export function scoreColor(score: number): string {
    if (score >= 85) return "text-green-400";
    if (score >= 75) return "text-yellow-400";
    if (score >= 65) return "text-orange-400";
    return "text-red-400";
}