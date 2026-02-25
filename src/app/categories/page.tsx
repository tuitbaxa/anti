"use client";
import { useState } from "react";
import Link from "next/link";
import { Navbar, MobileNav } from "@/components/Navbar";
import { CartDrawer } from "@/components/CartDrawer";
import { CATEGORIES, PRODUCTS } from "@/lib/data";

type CartItem = { id: string; name: string; price: number; img: string; qty: number };

const COLORS = [
    "#0ea5e9", "#f97316", "#10b981", "#8b5cf6",
    "#ec4899", "#f59e0b", "#06b6d4", "#ef4444",
    "#84cc16", "#6366f1", "#0284c7", "#fb923c",
];

// Compute real product count per category
const COUNT_BY_SLUG: Record<string, number> = {};
for (const p of PRODUCTS) {
    COUNT_BY_SLUG[p.category] = (COUNT_BY_SLUG[p.category] || 0) + 1;
}

export default function CategoriesPage() {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [cartOpen, setCartOpen] = useState(false);
    const totalQty = cart.reduce((s, i) => s + i.qty, 0);

    return (
        <div style={{ minHeight: "100vh", background: "#f0f9ff" }}>
            <Navbar cartCount={totalQty} onCartOpen={() => setCartOpen(true)} />
            <CartDrawer cart={cart} open={cartOpen} onClose={() => setCartOpen(false)} onUpdate={setCart} />

            <main style={{ maxWidth: 1340, margin: "0 auto", padding: "28px 20px 100px" }}>
                {/* Breadcrumb */}
                <p style={{ fontSize: 12, color: "#94a3b8", marginBottom: 18 }}>
                    <Link href="/" style={{ color: "#94a3b8", textDecoration: "none" }}>Главная</Link>
                    <span style={{ margin: "0 6px" }}>›</span>
                    <span style={{ color: "#0f172a", fontWeight: 600 }}>Все категории</span>
                </p>

                <h1 style={{ fontSize: 26, fontWeight: 900, color: "#0f172a", marginBottom: 24 }}>
                    Все категории
                </h1>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 14 }}>
                    {CATEGORIES.map((cat, i) => {
                        const realCount = COUNT_BY_SLUG[cat.slug] ?? 0;
                        return (
                            <Link key={cat.id} href={`/products?category=${cat.slug}`} style={{ textDecoration: "none" }}>
                                <div style={{
                                    background: "white", borderRadius: 20, padding: "20px 12px",
                                    textAlign: "center", boxShadow: "0 2px 8px rgba(14,165,233,.07)",
                                    transition: "all .2s", cursor: "pointer",
                                    border: "2px solid transparent",
                                }}
                                    onMouseEnter={e => {
                                        const d = e.currentTarget as HTMLDivElement;
                                        d.style.transform = "translateY(-5px)";
                                        d.style.boxShadow = "0 12px 28px rgba(14,165,233,.18)";
                                        d.style.borderColor = COLORS[i % COLORS.length];
                                    }}
                                    onMouseLeave={e => {
                                        const d = e.currentTarget as HTMLDivElement;
                                        d.style.transform = "";
                                        d.style.boxShadow = "0 2px 8px rgba(14,165,233,.07)";
                                        d.style.borderColor = "transparent";
                                    }}
                                >
                                    <div style={{
                                        width: 58, height: 58, borderRadius: 16,
                                        margin: "0 auto 12px",
                                        display: "flex", alignItems: "center", justifyContent: "center",
                                        fontSize: 30, background: COLORS[i % COLORS.length] + "18",
                                    }}>{cat.icon}</div>
                                    <p style={{ fontWeight: 700, color: "#0f172a", margin: "0 0 4px", fontSize: 13 }}>
                                        {cat.name}
                                    </p>
                                    <p style={{ fontSize: 11, color: "#94a3b8", margin: 0 }}>
                                        {realCount} {realCount === 1 ? "товар" : realCount >= 2 && realCount <= 4 ? "товара" : "товаров"}
                                    </p>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </main>

            <MobileNav cartCount={totalQty} onCartOpen={() => setCartOpen(true)} />
        </div>
    );
}
