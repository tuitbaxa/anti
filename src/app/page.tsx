"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Navbar, MobileNav } from "@/components/Navbar";
import { CartDrawer } from "@/components/CartDrawer";
import { PRODUCTS, CATEGORIES, price, disc } from "@/lib/data";

type CartItem = { id: string; name: string; price: number; img: string; qty: number };

const SLIDES = [
    { id: "1", tag: "🔥 Хит продаж", title: "Электроника до −30%", sub: "Смартфоны, ноутбуки, аксессуары", bg: "linear-gradient(135deg, #0ea5e9 0%, #0284c7 50%, #075985 100%)", href: "/products?category=electronics" },
    { id: "2", tag: "✨ Новая коллекция", title: "Мода 2025", sub: "Одежда и обувь от мировых брендов", bg: "linear-gradient(135deg, #f97316 0%, #ea580c 50%, #c2410c 100%)", href: "/products?category=clothing" },
    { id: "3", tag: "💰 Бюджетная зона", title: "Всё до 200 000 soʻm", sub: "Качественные товары по лучшей цене", bg: "linear-gradient(135deg, #10b981 0%, #059669 50%, #047857 100%)", href: "/products?maxPrice=200000" },
];

const TRUST = [
    { icon: "🚚", title: "Бесплатная доставка", sub: "от 200 000 soʻm" },
    { icon: "🛡️", title: "Официальная гарантия", sub: "На все товары" },
    { icon: "↩️", title: "Возврат 14 дней", sub: "Без вопросов" },
    { icon: "💳", title: "Рассрочка 0%", sub: "Click и Payme" },
];

function Stars({ r }: { r: number }) {
    return <span style={{ color: "#f59e0b", fontSize: 11 }}>{"★".repeat(Math.round(r))}{"☆".repeat(5 - Math.round(r))}</span>;
}

function PriceTag({ p }: { p: typeof PRODUCTS[0] }) {
    return (
        <div>
            <span style={{ fontSize: 15, fontWeight: 800, color: "#0f172a" }}>{price(p.price)}</span>
            {p.was && <span style={{ fontSize: 11, color: "#94a3b8", textDecoration: "line-through", marginLeft: 6 }}>{price(p.was)}</span>}
        </div>
    );
}

export default function Home() {
    const [slide, setSlide] = useState(0);
    const [loading, setLoading] = useState(true);
    const [cart, setCart] = useState<CartItem[]>([]);
    const [cartOpen, setCartOpen] = useState(false);
    const [adding, setAdding] = useState<string | null>(null);

    useEffect(() => {
        const t = setInterval(() => setSlide(s => (s + 1) % SLIDES.length), 4500);
        return () => clearInterval(t);
    }, []);

    useEffect(() => {
        const t = setTimeout(() => setLoading(false), 900);
        return () => clearTimeout(t);
    }, []);

    function addToCart(p: typeof PRODUCTS[0]) {
        setAdding(p.id);
        setTimeout(() => {
            setCart(prev => {
                const ex = prev.find(i => i.id === p.id);
                if (ex) return prev.map(i => i.id === p.id ? { ...i, qty: i.qty + 1 } : i);
                return [...prev, { id: p.id, name: p.name, price: p.price, img: p.img, qty: 1 }];
            });
            setAdding(null);
            setCartOpen(true);
        }, 350);
    }

    const totalQty = cart.reduce((s, i) => s + i.qty, 0);
    const s = SLIDES[slide];
    const featuredProducts = PRODUCTS.slice(0, 10);
    const budgetProducts = PRODUCTS.filter(p => p.price < 200_000).slice(0, 8);

    return (
        <div style={{ minHeight: "100vh", background: "#f0f9ff" }}>
            <Navbar cartCount={totalQty} onCartOpen={() => setCartOpen(true)} />
            <CartDrawer cart={cart} open={cartOpen} onClose={() => setCartOpen(false)} onUpdate={setCart} />

            <main style={{ maxWidth: 1340, margin: "0 auto", padding: "20px 20px 100px" }}>

                {/* ── HERO ── */}
                <div style={{
                    borderRadius: 24, overflow: "hidden", height: 360, position: "relative",
                    background: s.bg, marginBottom: 28,
                    display: "flex", alignItems: "center", transition: "background .7s ease",
                }}>
                    <div style={{ padding: "0 64px", maxWidth: 560, position: "relative", zIndex: 2 }}>
                        <span style={{
                            display: "inline-block", padding: "5px 16px", borderRadius: 20,
                            background: "rgba(255,255,255,.22)", color: "white", fontSize: 13,
                            fontWeight: 600, marginBottom: 14, backdropFilter: "blur(4px)",
                        }}>{s.tag}</span>
                        <h1 style={{ color: "white", fontSize: 42, fontWeight: 900, margin: "0 0 12px", lineHeight: 1.15, letterSpacing: -1 }}>{s.title}</h1>
                        <p style={{ color: "rgba(255,255,255,.85)", fontSize: 15, marginBottom: 26 }}>{s.sub}</p>
                        <Link href={s.href} style={{
                            display: "inline-block", padding: "12px 30px", borderRadius: 14,
                            background: "white", color: "#0284c7", fontWeight: 800, fontSize: 14,
                            textDecoration: "none", boxShadow: "0 4px 20px rgba(0,0,0,.15)",
                        }}>Смотреть →</Link>
                    </div>
                    {/* Decorative circles */}
                    <div style={{ position: "absolute", right: -80, top: -80, width: 340, height: 340, borderRadius: "50%", background: "rgba(255,255,255,.08)" }} />
                    <div style={{ position: "absolute", right: 80, bottom: -100, width: 220, height: 220, borderRadius: "50%", background: "rgba(255,255,255,.06)" }} />
                    <div style={{ position: "absolute", right: 180, top: 40, width: 120, height: 120, borderRadius: "50%", background: "rgba(255,255,255,.10)" }} />
                    {/* Dots */}
                    <div style={{ position: "absolute", bottom: 22, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 8 }}>
                        {SLIDES.map((_, i) => (
                            <button key={i} onClick={() => setSlide(i)} style={{
                                height: 7, width: i === slide ? 26 : 7, borderRadius: 4,
                                background: i === slide ? "white" : "rgba(255,255,255,.45)",
                                border: "none", cursor: "pointer", transition: "all .3s",
                                padding: 0,
                            }} />
                        ))}
                    </div>
                </div>

                {/* ── CATEGORIES ── */}
                <section style={{ marginBottom: 28 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                        <h2 style={{ fontSize: 26, fontWeight: 800, color: "#0f172a", margin: 0 }}>Категории</h2>
                        <Link href="/categories" style={{ color: "#0ea5e9", fontWeight: 600, fontSize: 15, textDecoration: "none" }}>Все категории →</Link>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 10 }}>
                        {CATEGORIES.slice(0, 10).map((cat, i) => {
                            const colors = ["#0ea5e9", "#f97316", "#10b981", "#8b5cf6", "#ec4899", "#f59e0b", "#06b6d4", "#ef4444", "#84cc16", "#6366f1"];
                            return (
                                <Link key={cat.id} href={`/products?category=${cat.slug}`} style={{ textDecoration: "none" }}>
                                    <div style={{
                                        background: "white", borderRadius: 14, padding: "14px 6px",
                                        textAlign: "center", boxShadow: "0 2px 8px rgba(14,165,233,.08)",
                                        transition: "transform .2s, box-shadow .2s", cursor: "pointer",
                                    }}
                                        onMouseEnter={e => { const d = e.currentTarget as HTMLDivElement; d.style.transform = "translateY(-4px)"; d.style.boxShadow = "0 8px 24px rgba(14,165,233,.18)"; }}
                                        onMouseLeave={e => { const d = e.currentTarget as HTMLDivElement; d.style.transform = ""; d.style.boxShadow = "0 2px 8px rgba(14,165,233,.08)"; }}
                                    >
                                        <div style={{
                                            width: 44, height: 44, borderRadius: 12, margin: "0 auto 8px",
                                            background: colors[i % 10] + "18",
                                            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24,
                                        }}>{cat.icon}</div>
                                        <p style={{ fontSize: 13, color: "#0f172a", fontWeight: 700, margin: 0 }}>{cat.name}</p>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </section>

                {/* ── TRUST BADGES ── */}
                <section style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 28 }}>
                    {TRUST.map((t, i) => (
                        <div key={i} style={{
                            background: i % 2 === 0 ? "linear-gradient(135deg,#0ea5e9,#0284c7)" : "linear-gradient(135deg,#f97316,#ea580c)",
                            borderRadius: 14, padding: "14px 16px",
                            display: "flex", alignItems: "center", gap: 10, color: "white",
                        }}>
                            <span style={{ fontSize: 28 }}>{t.icon}</span>
                            <div>
                                <p style={{ fontWeight: 700, fontSize: 14, margin: 0 }}>{t.title}</p>
                                <p style={{ fontSize: 12, opacity: .85, margin: 0 }}>{t.sub}</p>
                            </div>
                        </div>
                    ))}
                </section>

                {/* ── POPULAR PRODUCTS ── */}
                <section>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                        <h2 style={{ fontSize: 26, fontWeight: 800, color: "#0f172a", margin: 0 }}>⚡ Популярные товары</h2>
                        <Link href="/products" style={{ color: "#0ea5e9", fontWeight: 600, fontSize: 15, textDecoration: "none" }}>Смотреть все ({PRODUCTS.length}) →</Link>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 14 }}>
                        {loading
                            ? Array.from({ length: 10 }).map((_, i) => (
                                <div key={i} style={{ background: "white", borderRadius: 16, padding: 12 }}>
                                    <div className="skeleton" style={{ aspectRatio: "1", marginBottom: 10, borderRadius: 12 }} />
                                    <div className="skeleton" style={{ height: 12, width: "80%", marginBottom: 8 }} />
                                    <div className="skeleton" style={{ height: 10, width: "55%", marginBottom: 10 }} />
                                    <div className="skeleton" style={{ height: 32, width: "100%", marginTop: 8 }} />
                                </div>
                            ))
                            : featuredProducts.map(p => (
                                <ProductCard key={p.id} p={p} adding={adding} onAdd={addToCart} />
                            ))}
                    </div>
                </section>

                {/* ── BUDGET ZONE ── */}
                {!loading && budgetProducts.length > 0 && (
                    <section style={{ marginTop: 36 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                            <h2 style={{ fontSize: 20, fontWeight: 800, color: "#0f172a", margin: 0 }}>
                                💰 Бюджетная зона
                                <span style={{ marginLeft: 10, padding: "2px 10px", borderRadius: 20, background: "#dcfce7", color: "#16a34a", fontSize: 12, fontWeight: 700 }}>
                                    до 200 000 soʻm
                                </span>
                            </h2>
                            <Link href="/products?maxPrice=200000" style={{ color: "#0ea5e9", fontWeight: 600, fontSize: 13, textDecoration: "none" }}>Смотреть все →</Link>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
                            {budgetProducts.map(p => (
                                <ProductCard key={p.id} p={p} adding={adding} onAdd={addToCart} horizontal />
                            ))}
                        </div>
                    </section>
                )}

                {/* ── PROMO BANNERS ── */}
                <section style={{ marginTop: 36, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                    <Link href="/products?category=electronics&sale=true" style={{ textDecoration: "none" }}>
                        <div style={{
                            borderRadius: 20, padding: "28px 36px", position: "relative", overflow: "hidden",
                            background: "linear-gradient(135deg,#0ea5e9,#0369a1)", color: "white", cursor: "pointer",
                        }}>
                            <p style={{ opacity: .75, fontSize: 12, margin: "0 0 6px", fontWeight: 600 }}>ТОЛЬКО СЕГОДНЯ</p>
                            <h2 style={{ fontSize: 24, fontWeight: 900, margin: "0 0 8px" }}>Электроника −30%</h2>
                            <p style={{ opacity: .8, fontSize: 13, margin: "0 0 18px" }}>Смартфоны, ноутбуки, гаджеты</p>
                            <span style={{ display: "inline-block", padding: "9px 20px", borderRadius: 10, background: "white", color: "#0284c7", fontWeight: 700, fontSize: 13 }}>Перейти →</span>
                            <span style={{ position: "absolute", right: 20, bottom: 12, fontSize: 72, opacity: .12 }}>💻</span>
                        </div>
                    </Link>
                    <Link href="/products?category=clothing" style={{ textDecoration: "none" }}>
                        <div style={{
                            borderRadius: 20, padding: "28px 36px", position: "relative", overflow: "hidden",
                            background: "linear-gradient(135deg,#f97316,#b45309)", color: "white", cursor: "pointer",
                        }}>
                            <p style={{ opacity: .75, fontSize: 12, margin: "0 0 6px", fontWeight: 600 }}>НОВАЯ КОЛЛЕКЦИЯ</p>
                            <h2 style={{ fontSize: 24, fontWeight: 900, margin: "0 0 8px" }}>Одежда и Мода</h2>
                            <p style={{ opacity: .8, fontSize: 13, margin: "0 0 18px" }}>Тренды сезона уже в продаже</p>
                            <span style={{ display: "inline-block", padding: "9px 20px", borderRadius: 10, background: "white", color: "#ea580c", fontWeight: 700, fontSize: 13 }}>Смотреть →</span>
                            <span style={{ position: "absolute", right: 20, bottom: 12, fontSize: 72, opacity: .12 }}>👗</span>
                        </div>
                    </Link>
                </section>
            </main>

            {/* ── FOOTER ── */}
            <footer style={{ background: "#0f172a", color: "#94a3b8", padding: "36px 20px 20px" }}>
                <div style={{ maxWidth: 1340, margin: "0 auto" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 28, marginBottom: 28 }}>
                        <div>
                            <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10, textDecoration: "none" }}>
                                <div style={{ width: 34, height: 34, borderRadius: 10, background: "linear-gradient(135deg,#0ea5e9,#0284c7)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 900, fontSize: 18 }}>M</div>
                                <span style={{ fontWeight: 900, fontSize: 20, color: "white" }}>Market</span>
                            </Link>
                            <p style={{ fontSize: 12, lineHeight: 1.7, maxWidth: 260, color: "#64748b" }}>Ваш надёжный маркетплейс в Узбекистане. Тысячи товаров с быстрой доставкой.</p>
                            <p style={{ fontSize: 12, marginTop: 10 }}>📞 +998 78 123-45-67</p>
                            <p style={{ fontSize: 12 }}>📧 info@market.uz</p>
                        </div>
                        {[
                            { title: "Покупателям", links: [["Как заказать", "/help"], ["Оплата", "/help"], ["Доставка", "/help"], ["Возврат", "/help"]] },
                            { title: "Продавцам", links: [["Стать продавцом", "/seller/register"], ["Условия", "/terms"], ["Реклама", "/ads"]] },
                            { title: "Компания", links: [["О нас", "/about"], ["Новости", "/news"], ["Контакты", "/contact"]] },
                        ].map(col => (
                            <div key={col.title}>
                                <p style={{ color: "white", fontWeight: 700, marginBottom: 10, fontSize: 13 }}>{col.title}</p>
                                {col.links.map(([label, href]) => (
                                    <Link key={label} href={href} style={{ display: "block", color: "#64748b", fontSize: 12, marginBottom: 7, textDecoration: "none" }}
                                        onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = "#94a3b8"}
                                        onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = "#64748b"}
                                    >{label}</Link>
                                ))}
                            </div>
                        ))}
                    </div>
                    <div style={{ borderTop: "1px solid #1e293b", paddingTop: 16, display: "flex", justifyContent: "space-between", fontSize: 11, color: "#475569" }}>
                        <span>© 2025 Market UZ. Все права защищены.</span>
                        <span>Click &nbsp;|&nbsp; Payme &nbsp;|&nbsp; Uzum Pay &nbsp;|&nbsp; Visa &nbsp;|&nbsp; Mastercard</span>
                    </div>
                </div>
            </footer>

            <MobileNav cartCount={totalQty} onCartOpen={() => setCartOpen(true)} />
        </div>
    );
}

function ProductCard({ p, adding, onAdd, horizontal }: {
    p: typeof PRODUCTS[0];
    adding: string | null;
    onAdd: (p: typeof PRODUCTS[0]) => void;
    horizontal?: boolean;
}) {
    return (
        <div style={{
            background: "white", borderRadius: 16, padding: 16,
            boxShadow: "0 2px 8px rgba(14,165,233,.07)", display: "flex",
            flexDirection: horizontal ? "row" : "column", gap: horizontal ? 12 : 0,
            transition: "box-shadow .2s, transform .2s",
        }}
            onMouseEnter={e => { const d = e.currentTarget as HTMLDivElement; d.style.boxShadow = "0 8px 28px rgba(14,165,233,.16)"; d.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { const d = e.currentTarget as HTMLDivElement; d.style.boxShadow = "0 2px 8px rgba(14,165,233,.07)"; d.style.transform = ""; }}
        >
            <Link href={`/products/${p.slug}`} style={{ textDecoration: "none", flexShrink: 0 }}>
                <div style={{
                    position: "relative", borderRadius: 12, overflow: "hidden",
                    aspectRatio: "1", background: "#f0f9ff",
                    width: horizontal ? 90 : "auto", height: horizontal ? 90 : "auto",
                    marginBottom: horizontal ? 0 : 10,
                }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.img} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    {p.badge && (
                        <span style={{
                            position: "absolute", top: 6, left: 6,
                            background: p.badge === "Скидка" || p.badge === "Хит" ? "#ef4444" : p.badge === "Новинка" ? "#10b981" : "#0ea5e9",
                            color: "white", fontSize: 11, fontWeight: 700, padding: "3px 8px", borderRadius: 5,
                        }}>{p.badge}</span>
                    )}
                    {p.was && !horizontal && (
                        <span style={{
                            position: "absolute", top: p.badge ? 24 : 6, left: 6,
                            background: "#f97316", color: "white", fontSize: 11, fontWeight: 700,
                            padding: "3px 8px", borderRadius: 5,
                        }}>−{Math.round(((p.was - p.price) / p.was) * 100)}%</span>
                    )}
                </div>
            </Link>
            <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                <p style={{ fontSize: 14, color: "#0ea5e9", margin: "0 0 5px", fontWeight: 600 }}>{p.shop}</p>
                <Link href={`/products/${p.slug}`} style={{ textDecoration: "none", flex: 1 }}>
                    <p style={{
                        fontSize: horizontal ? 15 : 16, color: "#0f172a", fontWeight: 700,
                        margin: "0 0 8px", lineHeight: 1.4,
                        display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden",
                    }}>{p.name}</p>
                </Link>
                <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 7 }}>
                    <Stars r={p.rating} />
                    <span style={{ fontSize: 13, color: "#64748b" }}>({p.reviews})</span>
                </div>
                <div style={{ marginBottom: horizontal ? 0 : 10 }}>
                    <span style={{ fontSize: horizontal ? 16 : 18, fontWeight: 800, color: "#0f172a" }}>{price(p.price)}</span>
                    {p.was && <span style={{ fontSize: 13, color: "#94a3b8", textDecoration: "line-through", marginLeft: 5 }}>{price(p.was)}</span>}
                </div>
                {!horizontal && (
                    <button onClick={() => onAdd(p)} style={{
                        marginTop: "auto", width: "100%", padding: "10px", borderRadius: 10,
                        background: adding === p.id ? "#10b981" : "linear-gradient(135deg,#0ea5e9,#0284c7)",
                        color: "white", fontWeight: 700, fontSize: 14, border: "none", cursor: "pointer",
                        transition: "background .2s",
                    }}>{adding === p.id ? "✓ Добавлено" : "🛒 В корзину"}</button>
                )}
                {horizontal && (
                    <button onClick={() => onAdd(p)} style={{
                        padding: "8px 14px", borderRadius: 8,
                        background: adding === p.id ? "#10b981" : "#0ea5e9",
                        color: "white", fontWeight: 600, fontSize: 13, border: "none", cursor: "pointer",
                        alignSelf: "flex-start", transition: "background .2s",
                    }}>{adding === p.id ? "✓" : "+ В корзину"}</button>
                )}
            </div>
        </div>
    );
}
