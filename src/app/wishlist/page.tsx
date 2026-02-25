"use client";
import { useState } from "react";
import Link from "next/link";
import { Navbar, MobileNav } from "@/components/Navbar";
import { CartDrawer } from "@/components/CartDrawer";
import { PRODUCTS, price } from "@/lib/data";
import { useWishlist } from "@/hooks/useWishlist";

type CartItem = { id: string; name: string; price: number; img: string; qty: number };

export default function WishlistPage() {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [cartOpen, setCartOpen] = useState(false);
    const { items, remove } = useWishlist();
    const totalQty = cart.reduce((s, i) => s + i.qty, 0);

    // Get full product data for each wishlisted item
    const wishlistProducts = items.map(wi => PRODUCTS.find(p => p.id === wi.id)).filter(Boolean) as typeof PRODUCTS;

    function addToCart(p: typeof PRODUCTS[0]) {
        setCart(prev => {
            const ex = prev.find(i => i.id === p.id);
            if (ex) return prev.map(i => i.id === p.id ? { ...i, qty: i.qty + 1 } : i);
            return [...prev, { id: p.id, name: p.name, price: p.price, img: p.img, qty: 1 }];
        });
        setCartOpen(true);
    }

    return (
        <div style={{ minHeight: "100vh", background: "#f0f9ff" }}>
            <Navbar cartCount={totalQty} onCartOpen={() => setCartOpen(true)} />
            <CartDrawer cart={cart} open={cartOpen} onClose={() => setCartOpen(false)} onUpdate={setCart} />

            <main style={{ maxWidth: 1180, margin: "0 auto", padding: "28px 20px 100px" }}>
                <p style={{ fontSize: 14, color: "#94a3b8", marginBottom: 18 }}>
                    <Link href="/" style={{ color: "#94a3b8", textDecoration: "none" }}>Главная</Link>
                    <span style={{ margin: "0 6px" }}>›</span>
                    <span style={{ color: "#0f172a", fontWeight: 600 }}>Избранное</span>
                </p>

                <h1 style={{ fontSize: 22, fontWeight: 900, color: "#0f172a", margin: "0 0 20px" }}>
                    ❤️ Избранное
                    <span style={{ color: "#94a3b8", fontWeight: 400, fontSize: 16, marginLeft: 8 }}>
                        ({wishlistProducts.length})
                    </span>
                </h1>

                {wishlistProducts.length === 0 ? (
                    <div style={{ textAlign: "center", padding: "70px 20px", background: "white", borderRadius: 20 }}>
                        <div style={{ fontSize: 64, marginBottom: 14 }}>💔</div>
                        <p style={{ fontWeight: 700, fontSize: 18, color: "#0f172a", margin: "0 0 8px" }}>Список избранного пуст</p>
                        <p style={{ color: "#64748b", margin: "0 0 24px", fontSize: 14 }}>
                            Нажмите ❤️ на карточке товара, чтобы добавить в избранное
                        </p>
                        <Link href="/products" style={{
                            display: "inline-block", padding: "11px 28px", borderRadius: 12,
                            background: "linear-gradient(135deg,#0ea5e9,#0284c7)", color: "white",
                            textDecoration: "none", fontWeight: 700, fontSize: 14,
                        }}>Перейти в каталог →</Link>
                    </div>
                ) : (
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))", gap: 16 }}>
                        {wishlistProducts.map(p => (
                            <div key={p.id} style={{
                                background: "white", borderRadius: 16, padding: 12,
                                boxShadow: "0 2px 8px rgba(14,165,233,.07)",
                                transition: "box-shadow .2s, transform .2s",
                            }}
                                onMouseEnter={e => { const d = e.currentTarget as HTMLDivElement; d.style.boxShadow = "0 8px 24px rgba(14,165,233,.15)"; d.style.transform = "translateY(-2px)"; }}
                                onMouseLeave={e => { const d = e.currentTarget as HTMLDivElement; d.style.boxShadow = "0 2px 8px rgba(14,165,233,.07)"; d.style.transform = ""; }}
                            >
                                <div style={{ position: "relative" }}>
                                    <Link href={`/products/${p.slug}`}>
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={p.img} alt={p.name} style={{ width: "100%", aspectRatio: "1", objectFit: "cover", borderRadius: 10, display: "block" }} />
                                    </Link>
                                    {/* Remove button */}
                                    <button onClick={() => remove(p.id)} title="Удалить из избранного" style={{
                                        position: "absolute", top: 7, right: 7,
                                        width: 30, height: 30, borderRadius: "50%",
                                        background: "white", border: "none", cursor: "pointer",
                                        fontSize: 15, boxShadow: "0 2px 8px rgba(0,0,0,.14)",
                                        display: "flex", alignItems: "center", justifyContent: "center",
                                        transition: "background .15s",
                                    }}
                                        onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.background = "#fee2e2"}
                                        onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.background = "white"}
                                    >❌</button>
                                    {p.badge && (
                                        <span style={{
                                            position: "absolute", top: 7, left: 7, padding: "2px 8px",
                                            borderRadius: 6, background: p.badge === "Хит" || p.badge === "Скидка" ? "#ef4444" : "#10b981",
                                            color: "white", fontSize: 12, fontWeight: 700,
                                        }}>{p.badge}</span>
                                    )}
                                </div>
                                <div style={{ marginTop: 10 }}>
                                    <p style={{ fontSize: 14, color: "#0ea5e9", margin: "0 0 3px", fontWeight: 600 }}>{p.shop}</p>
                                    <Link href={`/products/${p.slug}`} style={{ textDecoration: "none" }}>
                                        <p style={{
                                            fontSize: 16, fontWeight: 700, color: "#0f172a",
                                            margin: "0 0 6px", lineHeight: 1.4,
                                            display: "-webkit-box", WebkitLineClamp: 2,
                                            WebkitBoxOrient: "vertical", overflow: "hidden",
                                        }}>{p.name}</p>
                                    </Link>
                                    <div style={{ marginBottom: 8 }}>
                                        <span style={{ fontSize: 18, fontWeight: 800, color: "#0f172a" }}>{price(p.price)}</span>
                                        {p.was && <span style={{ fontSize: 13, color: "#94a3b8", textDecoration: "line-through", marginLeft: 6 }}>{price(p.was)}</span>}
                                    </div>
                                    <button onClick={() => addToCart(p)} style={{
                                        width: "100%", padding: "8px", borderRadius: 9,
                                        background: "linear-gradient(135deg,#0ea5e9,#0284c7)",
                                        color: "white", fontWeight: 700, fontSize: 14, border: "none", cursor: "pointer",
                                    }}>🛒 В корзину</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
            <MobileNav cartCount={totalQty} onCartOpen={() => setCartOpen(true)} />
        </div>
    );
}
