import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "ghost" | "outline" | "destructive";
    size?: "sm" | "md" | "lg" | "icon";
    loading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
            className,
            variant = "primary",
            size = "md",
            loading = false,
            children,
            disabled,
            ...props
        },
        ref
    ) => {
        const base =
            "inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none select-none";

        const variants = {
            primary:
                "bg-gradient-to-r from-violet-600 to-purple-700 text-white hover:from-violet-500 hover:to-purple-600 hover:shadow-lg hover:shadow-violet-500/30 active:scale-95",
            secondary:
                "bg-violet-100 text-violet-800 hover:bg-violet-200 active:scale-95",
            ghost:
                "text-violet-700 hover:bg-violet-50 active:scale-95",
            outline:
                "border-2 border-violet-200 text-violet-700 hover:bg-violet-50 hover:border-violet-400 active:scale-95",
            destructive:
                "bg-red-500 text-white hover:bg-red-600 active:scale-95",
        };

        const sizes = {
            sm: "px-3 py-1.5 text-sm gap-1.5",
            md: "px-5 py-2.5 text-sm gap-2",
            lg: "px-7 py-3 text-base gap-2",
            icon: "w-10 h-10",
        };

        return (
            <button
                ref={ref}
                className={cn(base, variants[variant], sizes[size], className)}
                disabled={disabled || loading}
                {...props}
            >
                {loading ? (
                    <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                ) : null}
                {children}
            </button>
        );
    }
);

Button.displayName = "Button";
export { Button };
