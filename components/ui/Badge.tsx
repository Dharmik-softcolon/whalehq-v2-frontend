// frontend/components/ui/Badge.tsx
// Simple badge — no package needed, pure Tailwind

import { cn } from "@/lib/utils";

interface BadgeProps {
    children: React.ReactNode;
    variant?: "green" | "red" | "blue" | "yellow" | "gray";
    className?: string;
}

export default function Badge({
                                  children,
                                  variant = "gray",
                                  className,
                              }: BadgeProps) {
    const variants = {
        green:  "bg-green-900/40  text-green-400  border-green-800",
        red:    "bg-red-900/40    text-red-400    border-red-800",
        blue:   "bg-blue-900/40   text-blue-400   border-blue-800",
        yellow: "bg-yellow-900/40 text-yellow-400 border-yellow-800",
        gray:   "bg-gray-800      text-gray-400   border-gray-700",
    };

    return (
        <span
            className={cn(
                "inline-flex items-center px-2 py-0.5 rounded-full",
                "text-xs font-medium border",
                variants[variant],
                className,
            )}
        >
      {children}
    </span>
    );
}