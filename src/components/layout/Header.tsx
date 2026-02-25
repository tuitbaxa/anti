"use client";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import {
    Search, ShoppingCart, User, Menu, X,
    ChevronDown, Bell, Heart, LogIn, MapPin,
} from "lucide-react";
import { useCartStore } from "@/lib/store/cartStore";
import { cn } from "@/lib/utils";
import { CATEGORIES } from "@/lib/constants";

export function Header() {
    const [searchQuery, setSearchQuery] = useState("");
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [categoryMenuOpen, setCategoryMenuOpen] = useState(false);
    const totalItems = useCartStore((s) => s.getTotalItems());
    const toggleCart = useCartStore((s) => s.toggleCart);
    const catRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 8);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (catRef.current && !catRef.current.contains(e.target as Node)) {
                setCategoryMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    return (
        <>
            <header
                className={cn(
                    "sticky top-0 z-50 bg-white transition-shadow duration-300",
                    scrolled && "shadow-md"
                )}
            >
                {/* Top bar */}
                <div className="bg-gradient-to-r from-violet-700 to-purple-800 text-white text-xs py-1.5 hidden md:block">
                    <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
                        <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1"><MapPin size={10} /> Toshkent</span>
                            <span>Бесплатная доставка от 200 000 so'm</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <Link href="/seller" className="hover:text-violet-200">Стать продавцом</Link>
                            <Link href="/help" className="hover:text-violet-200">Помощь</Link>
                        </div>
                    </div>
                </div>

                {/* Main header */}
                <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3 md:gap-4">
                    {/* Logo */}
                    <Link href="/" className="flex-shrink-0 flex items-center gap-1">
                        <div className="w-8 h-8 bg-gradient-to-br from-violet-600 to-purple-800 rounded-lg flex items-center justify-center shadow-purple">
                            <span className="text-white font-bold text-sm">U</span>
                        </div>
                        <span className="hidden md:block text-xl font-black text-violet-800 tracking-tight font-display">
                            uzum
                        </span>
                    </Link>

                    {/* Categories dropdown */}
                    <div className="relative hidden md:block flex-shrink-0" ref={catRef}>
                        <button
                            onClick={() => setCategoryMenuOpen((v) => !v)}
                            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-violet-50 text-violet-700 text-sm font-medium hover:bg-violet-100 transition-colors"
                        >
                            <Menu size={15} />
                            Каталог
                            <ChevronDown size={13} className={cn("transition-transform", categoryMenuOpen && "rotate-180")} />
                        </button>

                        {categoryMenuOpen && (
                            <div className="absolute left-0 top-full mt-2 w-64 bg-white rounded-2xl shadow-xl border border-violet-100 py-2 z-50 animate-slide-up">
                                {CATEGORIES.map((cat) => (
                                    <Link
                                        key={cat.id}
                                        href={`/products?category=${cat.slug}`}
                                        onClick={() => setCategoryMenuOpen(false)}
                                        className="flex items-center gap-3 px-4 py-2.5 hover:bg-violet-50 transition-colors"
                                    >
                                        <span className="text-xl">{cat.icon}</span>
                                        <div>
                                            <p className="text-sm font-medium text-slate-800">{cat.name}</p>
                                            <p className="text-xs text-slate-400">{cat.count.toLocaleString()} товаров</p>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Search */}
                    <form
                        className="flex-1 relative"
                        onSubmit={(e) => { e.preventDefault(); }}
                    >
                        <div className="relative">
                            <Search
                                size={16}
                                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-violet-400 pointer-events-none"
                            />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Поиск товаров, брендов и магазинов..."
                                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-violet-200 bg-violet-50 text-slate-800 placeholder-violet-300 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400 focus:bg-white focus:border-transparent transition-all"
                            />
                        </div>
                    </form>

                    {/* Actions */}
                    <div className="flex items-center gap-1 md:gap-2 flex-shrink-0">
                        <Link
                            href="/wishlist"
                            className="relative hidden md:flex w-10 h-10 items-center justify-center rounded-xl text-slate-600 hover:bg-violet-50 hover:text-violet-700 transition-colors"
                        >
                            <Heart size={20} />
                        </Link>

                        <Link
                            href="/notifications"
                            className="relative hidden md:flex w-10 h-10 items-center justify-center rounded-xl text-slate-600 hover:bg-violet-50 hover:text-violet-700 transition-colors"
                        >
                            <Bell size={20} />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
                        </Link>

                        {/* Cart */}
                        <button
                            onClick={toggleCart}
                            className="relative flex w-10 h-10 items-center justify-center rounded-xl text-slate-600 hover:bg-violet-50 hover:text-violet-700 transition-colors"
                        >
                            <ShoppingCart size={20} />
                            {totalItems > 0 && (
                                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-gradient-to-r from-violet-600 to-purple-700 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1 animate-bounce-gentle">
                                    {totalItems > 99 ? "99+" : totalItems}
                                </span>
                            )}
                        </button>

                        {/* User */}
                        <Link
                            href="/auth/login"
                            className="hidden md:flex items-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-700 text-white text-sm font-medium hover:from-violet-500 hover:to-purple-600 hover:shadow-lg hover:shadow-violet-500/30 transition-all"
                        >
                            <LogIn size={15} />
                            Войти
                        </Link>

                        {/* Mobile menu toggle */}
                        <button
                            onClick={() => setMobileMenuOpen((v) => !v)}
                            className="flex md:hidden w-10 h-10 items-center justify-center rounded-xl text-slate-600 hover:bg-violet-50"
                        >
                            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </div>

                {/* Mobile menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden border-t border-violet-100 bg-white px-4 py-3 animate-slide-up">
                        <div className="grid grid-cols-4 gap-3 mb-4">
                            {CATEGORIES.slice(0, 8).map((cat) => (
                                <Link
                                    key={cat.id}
                                    href={`/products?category=${cat.slug}`}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex flex-col items-center gap-1 p-2 rounded-xl bg-violet-50 text-center"
                                >
                                    <span className="text-2xl">{cat.icon}</span>
                                    <span className="text-[10px] text-slate-600 truncate w-full text-center">{cat.name}</span>
                                </Link>
                            ))}
                        </div>
                        <Link
                            href="/auth/login"
                            className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-purple-700 text-white font-medium text-sm"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            <User size={16} />
                            Войти или зарегистрироваться
                        </Link>
                    </div>
                )}
            </header>
        </>
    );
}
