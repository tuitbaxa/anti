"use client";
import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Navbar, MobileNav } from "@/components/Navbar";
import { CartDrawer } from "@/components/CartDrawer";
import { PRODUCTS, price, disc } from "@/lib/data";
import { useWishlist } from "@/hooks/useWishlist";

type CartItem = { id: string; name: string; price: number; img: string; qty: number };

function Stars({ r }: { r: number }) {
    return <span style={{ color: "#f59e0b", fontSize: 14 }}>{"★".repeat(Math.round(r))}{"☆".repeat(5 - Math.round(r))}</span>;
}

export default function ProductDetailPage() {
    const params = useParams();
    const slug = typeof params.slug === "string" ? params.slug : "";
    const product = PRODUCTS.find(p => p.slug === slug);
    if (!product) return (
        <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f0f9ff", flexDirection: "column", gap: 16 }}>
            <div style={{ fontSize: 64 }}>😕</div>
            <h1 style={{ color: "#0f172a", fontWeight: 900 }}>Товар не найден</h1>
            <Link href="/products" style={{ color: "#0ea5e9", fontWeight: 700 }}>← Вернуться в каталог</Link>
        </div>
    );
    return <ProductDetail product={product} />;
}

function ProductDetail({ product }: { product: typeof PRODUCTS[0] }) {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [cartOpen, setCartOpen] = useState(false);
    const [qty, setQty] = useState(1);
    const [added, setAdded] = useState(false);
    const [activeImg, setActiveImg] = useState(product.img);
    const [tab, setTab] = useState<"desc" | "specs" | "reviews">("desc");
    const { isWishlisted, toggle } = useWishlist();
    const wishlisted = isWishlisted(product.id);

    const totalQty = cart.reduce((s, i) => s + i.qty, 0);
    const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

    function addToCart() {
        setAdded(true);
        setCart(prev => {
            const ex = prev.find(i => i.id === product.id);
            if (ex) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + qty } : i);
            return [...prev, { id: product.id, name: product.name, price: product.price, img: product.img, qty }];
        });
        setTimeout(() => setAdded(false), 2000);
        setCartOpen(true);
    }

    const savings = product.was ? product.was - product.price : 0;


    return (
        <div style={{ minHeight: "100vh", background: "#f5f3ff" }}>
            <Navbar cartCount={totalQty} onCartOpen={() => setCartOpen(true)} />
            <CartDrawer cart={cart} open={cartOpen} onClose={() => setCartOpen(false)} onUpdate={setCart} />

            <main style={{ maxWidth: 1280, margin: "0 auto", padding: "24px 20px 100px" }}>
                {/* Breadcrumb */}
                <div style={{ fontSize: 13, color: "#8b5cf6", marginBottom: 24 }}>
                    <Link href="/" style={{ color: "#8b5cf6", textDecoration: "none" }}>Главная</Link>
                    <span style={{ margin: "0 6px" }}>›</span>
                    <Link href="/products" style={{ color: "#8b5cf6", textDecoration: "none" }}>Товары</Link>
                    <span style={{ margin: "0 6px" }}>›</span>
                    <span style={{ color: "#1e1b4b", fontWeight: 600 }}>{product.name}</span>
                </div>

                {/* Main card */}
                <div style={{ background: "white", borderRadius: 24, padding: 32, boxShadow: "0 2px 12px rgba(109,40,217,.08)", marginBottom: 24, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
                    {/* Images */}
                    <div>
                        <div style={{ borderRadius: 20, overflow: "hidden", aspectRatio: "1", background: "#f5f3ff", marginBottom: 12 }}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={activeImg} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                        </div>
                        {/* Thumbnails */}
                        <div style={{ display: "flex", gap: 8 }}>
                            {[product.img, product.img, product.img].map((img, i) => (
                                <button key={i} onClick={() => setActiveImg(img)} style={{
                                    width: 64, height: 64, borderRadius: 12, overflow: "hidden", border: activeImg === img ? "2px solid #7c3aed" : "2px solid transparent",
                                    padding: 0, cursor: "pointer", background: "none",
                                }}>
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Info */}
                    <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                            <span style={{ fontSize: 12, color: "#8b5cf6", fontWeight: 600 }}>🏪 {product.shop}</span>
                            {product.badge && (
                                <span style={{ padding: "2px 10px", borderRadius: 20, background: "#f3f0ff", color: "#7c3aed", fontSize: 11, fontWeight: 700 }}>{product.badge}</span>
                            )}
                        </div>

                        <h1 style={{ fontSize: 24, fontWeight: 900, color: "#1e1b4b", margin: "0 0 12px", lineHeight: 1.3 }}>{product.name}</h1>

                        {/* Rating */}
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20, padding: "10px 0", borderBottom: "1px solid #f3f0ff", borderTop: "1px solid #f3f0ff" }}>
                            <Stars r={product.rating} />
                            <span style={{ fontWeight: 700, color: "#5b21b6" }}>{product.rating}</span>
                            <span style={{ color: "#a78bfa", fontSize: 13 }}>{product.reviews} отзывов</span>
                        </div>

                        {/* Price */}
                        <div style={{ marginBottom: 20 }}>
                            <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                                <span style={{ fontSize: 32, fontWeight: 900, color: "#1e1b4b" }}>{price(product.price)}</span>
                                {product.was && (
                                    <span style={{ fontSize: 16, color: "#a78bfa", textDecoration: "line-through" }}>{price(product.was)}</span>
                                )}
                            </div>
                            {savings > 0 && (
                                <div style={{ marginTop: 6, display: "flex", gap: 8, alignItems: "center" }}>
                                    <span style={{ padding: "3px 10px", borderRadius: 8, background: "#fef2f2", color: "#ef4444", fontWeight: 700, fontSize: 13 }}>−{disc(product.was!, product.price)}%</span>
                                    <span style={{ color: "#10b981", fontWeight: 600, fontSize: 13 }}>Экономия: {price(savings)}</span>
                                </div>
                            )}
                        </div>

                        {/* Qty + Cart */}
                        <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 0, border: "1.5px solid #ddd6fe", borderRadius: 12, overflow: "hidden" }}>
                                <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ padding: "10px 16px", background: "none", border: "none", cursor: "pointer", fontSize: 18, fontWeight: 700, color: "#7c3aed" }}>−</button>
                                <span style={{ padding: "10px 16px", fontWeight: 800, fontSize: 16, borderLeft: "1px solid #ede9fe", borderRight: "1px solid #ede9fe", minWidth: 48, textAlign: "center" }}>{qty}</span>
                                <button onClick={() => setQty(q => q + 1)} style={{ padding: "10px 16px", background: "none", border: "none", cursor: "pointer", fontSize: 18, fontWeight: 700, color: "#7c3aed" }}>+</button>
                            </div>
                            <button onClick={addToCart} style={{
                                flex: 1, padding: "12px 24px", borderRadius: 12,
                                background: added ? "#10b981" : "linear-gradient(135deg,#7c3aed,#5b21b6)",
                                color: "white", fontWeight: 700, fontSize: 15, border: "none", cursor: "pointer",
                                transition: "background .3s",
                            }}>
                                {added ? "✓ Добавлено!" : "🛒 В корзину"}
                            </button>
                        </div>

                        <button onClick={() => toggle({
                            id: product.id, slug: product.slug, name: product.name,
                            price: product.price, img: product.img,
                            badge: product.badge, shop: product.shop,
                        })} style={{
                            width: "100%", padding: "12px", borderRadius: 12,
                            border: wishlisted ? "2px solid #ec4899" : "2px solid #0ea5e9",
                            background: wishlisted ? "#fdf2f8" : "none",
                            color: wishlisted ? "#ec4899" : "#0ea5e9",
                            fontWeight: 700, fontSize: 15, cursor: "pointer", transition: "all .2s",
                        }}>{wishlisted ? "❤️ В избранном ✓" : "🤍 В избранное"}</button>

                        {/* Delivery info */}
                        <div style={{ marginTop: 20, padding: 16, background: "#f5f3ff", borderRadius: 14 }}>
                            <p style={{ margin: "0 0 6px", fontSize: 13, color: "#1e1b4b" }}>🚚 <b>Доставка:</b> 1–3 рабочих дня</p>
                            <p style={{ margin: 0, fontSize: 13, color: "#1e1b4b" }}>✅ <b>Гарантия:</b> официальная, 12 месяцев</p>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div style={{ background: "white", borderRadius: 24, padding: 32, boxShadow: "0 2px 12px rgba(109,40,217,.08)", marginBottom: 24 }}>
                    <div style={{ display: "flex", gap: 4, marginBottom: 24, borderBottom: "2px solid #f3f0ff", paddingBottom: 0 }}>
                        {(["desc", "specs", "reviews"] as const).map(t => (
                            <button key={t} onClick={() => setTab(t)} style={{
                                padding: "10px 20px", borderRadius: "12px 12px 0 0", border: "none", cursor: "pointer", fontWeight: 700, fontSize: 14,
                                background: tab === t ? "linear-gradient(135deg,#7c3aed,#5b21b6)" : "none",
                                color: tab === t ? "white" : "#8b5cf6",
                            }}>
                                {{ desc: "Описание", specs: "Характеристики", reviews: "Отзывы" }[t]}
                            </button>
                        ))}
                    </div>

                    {tab === "desc" && <p style={{ color: "#4b5563", lineHeight: 1.8, fontSize: 15 }}>{product.description}</p>}

                    {tab === "specs" && (
                        <div style={{ display: "grid", gap: 8 }}>
                            {Object.entries(product.specs || {}).map(([k, v]) => (
                                <div key={k} style={{ display: "flex", gap: 16, padding: "10px 16px", background: "#faf9ff", borderRadius: 10 }}>
                                    <span style={{ color: "#8b5cf6", fontWeight: 600, minWidth: 140, fontSize: 14 }}>{k}</span>
                                    <span style={{ color: "#1e1b4b", fontWeight: 600, fontSize: 14 }}>{v as string}</span>
                                </div>
                            ))}
                        </div>
                    )}

                    {tab === "reviews" && (
                        <div>
                            {[{ name: "Алишер Т.", rating: 5, text: "Отличный товар! Доставили быстро, упаковка хорошая. Очень доволен покупкой.", date: "15 февраля 2025" },
                            { name: "Зулайхо М.", rating: 4, text: "Хорошее качество, соответствует описанию. Рекомендую!", date: "8 февраля 2025" }].map((r, i) => (
                                <div key={i} style={{ padding: 16, background: "#faf9ff", borderRadius: 14, marginBottom: 12 }}>
                                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                                        <span style={{ fontWeight: 700, color: "#1e1b4b" }}>{r.name}</span>
                                        <span style={{ fontSize: 12, color: "#a78bfa" }}>{r.date}</span>
                                    </div>
                                    <Stars r={r.rating} />
                                    <p style={{ margin: "8px 0 0", color: "#4b5563", lineHeight: 1.6 }}>{r.text}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Related */}
                {related.length > 0 && (
                    <div>
                        <h2 style={{ fontSize: 20, fontWeight: 800, color: "#1e1b4b", marginBottom: 16 }}>Похожие товары</h2>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
                            {related.map(p => (
                                <Link key={p.id} href={`/products/${p.slug}`} style={{ textDecoration: "none" }}>
                                    <div style={{ background: "white", borderRadius: 16, padding: 12, boxShadow: "0 2px 8px rgba(109,40,217,.07)" }}>
                                        <div style={{ borderRadius: 12, overflow: "hidden", aspectRatio: "1", marginBottom: 8 }}>
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img src={p.img} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                        </div>
                                        <p style={{ fontSize: 12, color: "#1e1b4b", fontWeight: 600, margin: "0 0 4px", overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>{p.name}</p>
                                        <p style={{ fontSize: 14, fontWeight: 800, color: "#5b21b6", margin: 0 }}>{price(p.price)}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </main>
            <MobileNav cartCount={totalQty} onCartOpen={() => setCartOpen(true)} />
        </div>
    );
}
