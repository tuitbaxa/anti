"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const C = { primary: "#0ea5e9", dark: "#0284c7", light: "#e0f2fe", accent: "#f97316" };

export function Navbar({ cartCount = 0, onCartOpen }: { cartCount?: number; onCartOpen?: () => void }) {
    const [scrolled, setScrolled] = useState(false);
    const [searchVal, setSearchVal] = useState("");
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const fn = () => setScrolled(window.scrollY > 4);
        window.addEventListener("scroll", fn, { passive: true });
        return () => window.removeEventListener("scroll", fn);
    }, []);

    useEffect(() => {
        try {
            const u = JSON.parse(localStorage.getItem("current_user") || "null");
            setIsLoggedIn(!!u);
        } catch { setIsLoggedIn(false); }
    }, [pathname]); // re-check on route change

    function handleLogout() {
        localStorage.removeItem("current_user");
        setIsLoggedIn(false);
        window.location.href = "/auth/login";
    }

    return (
        <header style={{
            position: "sticky", top: 0, zIndex: 100, background: "white",
            boxShadow: scrolled ? "0 2px 16px rgba(14,165,233,.14)" : "0 1px 0 #e0f2fe",
            transition: "box-shadow .2s",
        }}>
            {/* top bar */}
            <div style={{ background: "linear-gradient(90deg,#0284c7,#0ea5e9)", color: "white", fontSize: 12, padding: "4px 20px", display: "flex", justifyContent: "space-between" }}>
                <span>📍 Toshkent &nbsp;|&nbsp; Бесплатная доставка от 200 000 soʻm</span>
                <span>
                    <Link href="/seller/register" style={{ color: "rgba(255,255,255,.9)", textDecoration: "none", marginRight: 16 }}>Стать продавцом</Link>
                    <Link href="/help" style={{ color: "rgba(255,255,255,.9)", textDecoration: "none" }}>Помощь</Link>
                </span>
            </div>

            {/* main bar */}
            <div style={{ maxWidth: 1340, margin: "0 auto", padding: "10px 20px", display: "flex", alignItems: "center", gap: 14 }}>
                {/* logo */}
                <Link href="/" style={{ display: "flex", alignItems: "center", gap: 7, textDecoration: "none", flexShrink: 0 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg,#0ea5e9,#0284c7)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 900, fontSize: 18 }}>M</div>
                    <span style={{ fontWeight: 900, fontSize: 20, color: "#0284c7", letterSpacing: -0.5 }}>Market</span>
                </Link>

                {/* nav links */}
                <div style={{ display: "flex", gap: 2, flexShrink: 0 }}>
                    {[
                        { label: "Главная", href: "/" },
                        { label: "Каталог", href: "/categories" },
                        { label: "Товары", href: "/products" },
                    ].map(n => (
                        <Link key={n.href} href={n.href} style={{
                            padding: "6px 13px", borderRadius: 10, fontSize: 13, fontWeight: 600,
                            textDecoration: "none",
                            background: pathname === n.href ? "#e0f2fe" : "transparent",
                            color: pathname === n.href ? C.primary : "#475569",
                            transition: "background .15s, color .15s",
                        }}>{n.label}</Link>
                    ))}
                </div>

                {/* search */}
                <div style={{ flex: 1, position: "relative" }}>
                    <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", fontSize: 14 }}>🔍</span>
                    <input
                        value={searchVal}
                        onChange={e => setSearchVal(e.target.value)}
                        placeholder="Поиск товаров, брендов..."
                        style={{
                            width: "100%", padding: "10px 14px 10px 36px", borderRadius: 12,
                            border: "1.5px solid #bae6fd", background: "#f0f9ff", fontSize: 13,
                            outline: "none", color: "#0f172a", transition: "border .2s",
                        }}
                        onKeyDown={e => {
                            if (e.key === "Enter" && searchVal.trim()) {
                                window.location.href = `/products?q=${encodeURIComponent(searchVal.trim())}`;
                            }
                        }}
                        onFocus={e => (e.currentTarget.style.border = "1.5px solid #0ea5e9")}
                        onBlur={e => (e.currentTarget.style.border = "1.5px solid #bae6fd")}
                    />
                </div>

                {/* actions */}
                <Link href="/wishlist" style={{ fontSize: 22, textDecoration: "none" }} title="Избранное">❤️</Link>

                <button onClick={onCartOpen} style={{ position: "relative", background: "none", border: "none", cursor: "pointer", fontSize: 22, padding: 4 }} title="Корзина">
                    🛒
                    {cartCount > 0 && (
                        <span style={{
                            position: "absolute", top: 0, right: 0, background: "#f97316", color: "white",
                            borderRadius: "50%", width: 16, height: 16, fontSize: 9, fontWeight: 700,
                            display: "flex", alignItems: "center", justifyContent: "center",
                        }}>{cartCount}</span>
                    )}
                </button>

                <Link href="/account" style={{ fontSize: 22, textDecoration: "none" }} title="Профиль">👤</Link>

                {isLoggedIn ? (
                    <button onClick={handleLogout} style={{
                        padding: "8px 16px", borderRadius: 10,
                        background: "linear-gradient(135deg,#ef4444,#dc2626)",
                        color: "white", border: "none", fontWeight: 600, fontSize: 13,
                        cursor: "pointer", flexShrink: 0,
                    }}>Выйти</button>
                ) : (
                    <Link href="/auth/login" style={{
                        padding: "8px 16px", borderRadius: 10,
                        background: "linear-gradient(135deg,#0ea5e9,#0284c7)",
                        color: "white", textDecoration: "none", fontWeight: 600, fontSize: 13, flexShrink: 0,
                    }}>Войти</Link>
                )}
            </div>
        </header>
    );
}

export function MobileNav({ cartCount = 0, onCartOpen }: { cartCount?: number; onCartOpen?: () => void }) {
    const pathname = usePathname();
    const items = [
        { icon: "🏠", label: "Главная", href: "/" },
        { icon: "📦", label: "Каталог", href: "/categories" },
        { icon: "❤️", label: "Избранное", href: "/wishlist" },
        { icon: "👤", label: "Профиль", href: "/account" },
    ];
    return (
        <nav style={{
            position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 100,
            background: "rgba(255,255,255,.97)", backdropFilter: "blur(12px)",
            borderTop: "1px solid #e0f2fe", display: "flex",
        }}>
            {items.map(it => (
                <Link key={it.href} href={it.href} style={{
                    flex: 1, display: "flex", flexDirection: "column", alignItems: "center",
                    padding: "10px 4px", textDecoration: "none",
                    color: pathname === it.href ? C.primary : "#64748b", fontSize: 13, fontWeight: 600,
                }}>
                    <span style={{ fontSize: 26, marginBottom: 2 }}>{it.icon}</span>
                    {it.label}
                </Link>
            ))}
            <button onClick={onCartOpen} style={{
                flex: 1, display: "flex", flexDirection: "column", alignItems: "center",
                padding: "10px 4px", background: "none", border: "none", cursor: "pointer",
                color: "#64748b", fontSize: 13, fontWeight: 600, position: "relative",
            }}>
                <span style={{ fontSize: 26, marginBottom: 2 }}>🛒</span>
                Корзина
                {cartCount > 0 && (
                    <span style={{
                        position: "absolute", top: 4, left: "54%",
                        background: "#f97316", color: "white", borderRadius: "50%",
                        width: 15, height: 15, fontSize: 9, fontWeight: 700,
                        display: "flex", alignItems: "center", justifyContent: "center",
                    }}>{cartCount}</span>
                )}
            </button>
        </nav>
    );
}
