import { cn } from "@/lib/utils";

interface BadgeProps {
    children: React.ReactNode;
    variant?: "primary" | "sale" | "new" | "popular" | "premium" | "top";
    className?: string;
}

const variantStyles = {
    primary: "bg-violet-100 text-violet-700",
    sale: "bg-red-100 text-red-600",
    new: "bg-emerald-100 text-emerald-700",
    popular: "bg-orange-100 text-orange-700",
    premium: "bg-yellow-100 text-yellow-700",
    top: "bg-blue-100 text-blue-700",
};

export function Badge({ children, variant = "primary", className }: BadgeProps) {
    return (
        <span
            className={cn(
                "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold",
                variantStyles[variant],
                className
            )}
        >
            {children}
        </span>
    );
}

interface DiscountBadgeProps {
    percent: number;
    className?: string;
}
export function DiscountBadge({ percent, className }: DiscountBadgeProps) {
    return (
        <span
            className={cn(
                "inline-flex items-center px-2 py-0.5 rounded-lg bg-red-500 text-white text-xs font-bold",
                className
            )}
        >
            -{percent}%
        </span>
    );
}
