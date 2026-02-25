"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Grid3X3, ShoppingCart, User, Heart } from "lucide-react";
import { useCartStore } from "@/lib/store/cartStore";
import { cn } from "@/lib/utils";

const navItems = [
    { href: "/", icon: Home, label: "Главная" },
    { href: "/categories", icon: Grid3X3, label: "Каталог" },
    { href: "/wishlist", icon: Heart, label: "Избранное" },
    { href: "/account", icon: User, label: "Профиль" },
];

export function MobileNav() {
    const pathname = usePathname();
    const totalItems = useCartStore((s) => s.getTotalItems());
    const toggleCart = useCartStore((s) => s.toggleCart);

    return (
        <nav className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white/95 backdrop-blur-md border-t border-slate-100 safe-area-pb">
            <div className="flex items-center justify-around px-2 py-2">
                {navItems.map(({ href, icon: Icon, label }) => {
                    const active = pathname === href;
                    return (
                        <Link
                            key={href}
                            href={href}
                            className={cn(
                                "flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors",
                                active
                                    ? "text-violet-700"
                                    : "text-slate-500 hover:text-violet-500"
                            )}
                        >
                            <div className={cn(
                                "w-8 h-8 flex items-center justify-center rounded-xl transition-all",
                                active && "bg-violet-100"
                            )}>
                                <Icon size={18} strokeWidth={active ? 2.5 : 1.8} />
                            </div>
                            <span className={cn(
                                "text-[10px] font-medium",
                                active ? "text-violet-700" : "text-slate-400"
                            )}>
                                {label}
                            </span>
                        </Link>
                    );
                })}

                {/* Cart button */}
                <button
                    onClick={toggleCart}
                    className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl text-slate-500 hover:text-violet-500 transition-colors relative"
                >
                    <div className="w-8 h-8 flex items-center justify-center rounded-xl relative">
                        <ShoppingCart size={18} strokeWidth={1.8} />
                        {totalItems > 0 && (
                            <span className="absolute -top-1 -right-1 min-w-[16px] h-[16px] bg-violet-600 text-white text-[9px] font-bold rounded-full flex items-center justify-center px-0.5">
                                {totalItems}
                            </span>
                        )}
                    </div>
                    <span className="text-[10px] font-medium text-slate-400">Корзина</span>
                </button>
            </div>
        </nav>
    );
}
