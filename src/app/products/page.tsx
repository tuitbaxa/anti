"use client";
import { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Navbar, MobileNav } from "@/components/Navbar";
import { CartDrawer } from "@/components/CartDrawer";
import { PRODUCTS, CATEGORIES, price, disc } from "@/lib/data";

type CartItem = { id: string; name: string; price: number; img: string; qty: number };

function Stars({ r }: { r: number }) {
    return <span style={{ color: "#f59e0b", fontSize: 11 }}>{"★".repeat(Math.round(r))}{"☆".repeat(5 - Math.round(r))}</span>;
}

function ProductsContent() {
    const params = useSearchParams();
    const category = params.get("category") || "";
    const q = params.get("q") || "";
    const maxPriceParam = params.get("maxPrice");
    const [cart, setCart] = useState<CartItem[]>([]);
    const [cartOpen, setCartOpen] = useState(false);
    const [sort, setSort] = useState("popular");
    const [maxPrice, setMaxPrice] = useState(maxPriceParam ? Number(maxPriceParam) : 20_000_000);
    const [selectedCat, setSelectedCat] = useState(category);
    const [adding, setAdding] = useState<string | null>(null);

    const totalQty = cart.reduce((s, i) => s + i.qty, 0);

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

    let filtered = PRODUCTS.filter(p => {
        if (selectedCat && p.category !== selectedCat) return false;
        if (p.price > maxPrice) return false;
        if (q && !p.name.toLowerCase().includes(q.toLowerCase())) return false;
        return true;
    });

    if (sort === "price_asc") filtered = [...filtered].sort((a, b) => a.price - b.price);
    if (sort === "price_desc") filtered = [...filtered].sort((a, b) => b.price - a.price);
    if (sort === "rating") filtered = [...filtered].sort((a, b) => b.rating - a.rating);
    if (sort === "discount") filtered = [...filtered].sort((a, b) => (b.was ? disc(b.was, b.price) : 0) - (a.was ? disc(a.was, a.price) : 0));

    return (
        <div style={{ minHeight: "100vh", background: "#f0f9ff" }}>
            <Navbar cartCount={totalQty} onCartOpen={() => setCartOpen(true)} />
            <CartDrawer cart={cart} open={cartOpen} onClose={() => setCartOpen(false)} onUpdate={setCart} />

            <main style={{ maxWidth: 1340, margin: "0 auto", padding: "20px 20px 100px", display: "flex", gap: 20 }}>
                {/* SIDEBAR */}
                <aside style={{ width: 230, flexShrink: 0 }}>
                    <div style={{ background: "white", borderRadius: 16, padding: 18, boxShadow: "0 2px 8px rgba(14,165,233,.08)", marginBottom: 14 }}>
                        <p style={{ fontWeight: 800, color: "#0f172a", marginBottom: 12, fontSize: 16 }}>Категории</p>
                        <button onClick={() => setSelectedCat("")} style={{
                            display: "block", width: "100%", textAlign: "left", padding: "8px 10px", borderRadius: 9,
                            background: !selectedCat ? "#e0f2fe" : "none", color: !selectedCat ? "#0ea5e9" : "#475569",
                            border: "none", cursor: "pointer", fontWeight: !selectedCat ? 700 : 400, marginBottom: 3, fontSize: 15,
                        }}>Все категории</button>
                        {CATEGORIES.map(cat => (
                            <button key={cat.id} onClick={() => setSelectedCat(cat.slug)} style={{
                                display: "block", width: "100%", textAlign: "left", padding: "8px 10px", borderRadius: 9,
                                background: selectedCat === cat.slug ? "#e0f2fe" : "none",
                                color: selectedCat === cat.slug ? "#0ea5e9" : "#475569",
                                border: "none", cursor: "pointer", fontWeight: selectedCat === cat.slug ? 700 : 400, marginBottom: 2, fontSize: 15,
                            }}>{cat.icon} {cat.name}</button>
                        ))}
                    </div>

                    <div style={{ background: "white", borderRadius: 16, padding: 18, boxShadow: "0 2px 8px rgba(14,165,233,.08)" }}>
                        <p style={{ fontWeight: 800, color: "#0f172a", marginBottom: 12, fontSize: 14 }}>Цена до</p>
                        <p style={{ color: "#0ea5e9", fontWeight: 700, marginBottom: 8, fontSize: 13 }}>{price(maxPrice)}</p>
                        <input type="range" min={50000} max={20000000} step={50000}
                            value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))}
                            style={{ width: "100%", accentColor: "#0ea5e9" }} />
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "#94a3b8", marginTop: 4 }}>
                            <span>50 000</span><span>20 000 000</span>
                        </div>
                        {/* quick budget buttons */}
                        <div style={{ display: "flex", gap: 6, marginTop: 12, flexWrap: "wrap" }}>
                            {[100_000, 200_000, 500_000, 1_000_000].map(v => (
                                <button key={v} onClick={() => setMaxPrice(v)} style={{
                                    padding: "4px 10px", borderRadius: 8, fontSize: 11, fontWeight: 600, cursor: "pointer",
                                    background: maxPrice === v ? "#0ea5e9" : "#e0f2fe",
                                    color: maxPrice === v ? "white" : "#0284c7", border: "none",
                                }}>{new Intl.NumberFormat("ru-RU").format(v / 1000)}K</button>
                            ))}
                        </div>
                    </div>
                </aside>

                {/* CONTENT */}
                <div style={{ flex: 1 }}>
                    {/* breadcrumb */}
                    <div style={{ fontSize: 12, color: "#94a3b8", marginBottom: 8 }}>
                        <Link href="/" style={{ color: "#94a3b8", textDecoration: "none" }}>Главная</Link>
                        <span style={{ margin: "0 6px" }}>›</span>
                        <span style={{ color: "#0f172a", fontWeight: 600 }}>
                            {q ? `Поиск: "${q}"` : selectedCat ? CATEGORIES.find(c => c.slug === selectedCat)?.name : "Все товары"}
                        </span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                        <h1 style={{ fontSize: 20, fontWeight: 800, color: "#0f172a", margin: 0 }}>
                            {filtered.length} товаров
                        </h1>
                        <select value={sort} onChange={e => setSort(e.target.value)} style={{
                            padding: "8px 14px", borderRadius: 10, border: "1.5px solid #bae6fd",
                            background: "white", color: "#0f172a", fontSize: 13, cursor: "pointer", outline: "none",
                        }}>
                            <option value="popular">По популярности</option>
                            <option value="price_asc">Сначала дешевле</option>
                            <option value="price_desc">Сначала дороже</option>
                            <option value="rating">По рейтингу</option>
                            <option value="discount">По скидке</option>
                        </select>
                    </div>

                    {filtered.length === 0 ? (
                        <div style={{ textAlign: "center", padding: "60px 20px", background: "white", borderRadius: 20 }}>
                            <div style={{ fontSize: 60, marginBottom: 12 }}>😕</div>
                            <p style={{ fontWeight: 700, fontSize: 17, color: "#0f172a" }}>Товары не найдены</p>
                            <p style={{ color: "#64748b" }}>Попробуйте другой фильтр или категорию</p>
                            <button onClick={() => { setSelectedCat(""); setMaxPrice(20_000_000); }} style={{
                                marginTop: 16, padding: "10px 24px", borderRadius: 10, background: "#0ea5e9",
                                color: "white", fontWeight: 700, border: "none", cursor: "pointer", fontSize: 14,
                            }}>Сбросить фильтры</button>
                        </div>
                    ) : (
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
                            {filtered.map(p => (
                                <div key={p.id} style={{
                                    background: "white", borderRadius: 16, padding: 16,
                                    boxShadow: "0 2px 8px rgba(14,165,233,.07)", display: "flex", flexDirection: "column",
                                    transition: "box-shadow .2s, transform .2s",
                                }}
                                    onMouseEnter={e => { const d = e.currentTarget as HTMLDivElement; d.style.boxShadow = "0 8px 24px rgba(14,165,233,.16)"; d.style.transform = "translateY(-2px)"; }}
                                    onMouseLeave={e => { const d = e.currentTarget as HTMLDivElement; d.style.boxShadow = "0 2px 8px rgba(14,165,233,.07)"; d.style.transform = ""; }}
                                >
                                    <Link href={`/products/${p.slug}`} style={{ textDecoration: "none" }}>
                                        <div style={{ position: "relative", borderRadius: 12, overflow: "hidden", aspectRatio: "1", marginBottom: 10, background: "#f0f9ff" }}>
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img src={p.img} alt={p.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                            {p.badge && (
                                                <span style={{
                                                    position: "absolute", top: 7, left: 7,
                                                    background: p.badge === "Скидка" || p.badge === "Хит" ? "#ef4444" : p.badge === "Новинка" ? "#10b981" : "#0ea5e9",
                                                    color: "white", fontSize: 11, fontWeight: 700, padding: "3px 8px", borderRadius: 6,
                                                }}>{p.badge}</span>
                                            )}
                                            {p.was && (
                                                <span style={{
                                                    position: "absolute", top: p.badge ? 30 : 7, left: 7,
                                                    background: "#f97316", color: "white", fontSize: 11, fontWeight: 700, padding: "3px 8px", borderRadius: 6,
                                                }}>−{disc(p.was, p.price)}%</span>
                                            )}
                                        </div>
                                    </Link>
                                    <p style={{ fontSize: 14, color: "#0ea5e9", margin: "0 0 5px", fontWeight: 600 }}>{p.shop}</p>
                                    <Link href={`/products/${p.slug}`} style={{ textDecoration: "none", flex: 1 }}>
                                        <p style={{
                                            fontSize: 16, color: "#0f172a", fontWeight: 700, margin: "0 0 8px", lineHeight: 1.4,
                                            display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden",
                                        }}>{p.name}</p>
                                    </Link>
                                    <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 7 }}>
                                        <Stars r={p.rating} />
                                        <span style={{ fontSize: 13, color: "#64748b" }}>{p.rating} ({p.reviews})</span>
                                    </div>
                                    <p style={{ fontSize: 18, fontWeight: 800, color: "#0f172a", margin: "0 0 3px" }}>{price(p.price)}</p>
                                    {p.was && <p style={{ fontSize: 13, color: "#94a3b8", textDecoration: "line-through", margin: "0 0 10px" }}>{price(p.was)}</p>}
                                    <button onClick={() => addToCart(p)} style={{
                                        marginTop: "auto", width: "100%", padding: "10px", borderRadius: 10,
                                        background: adding === p.id ? "#10b981" : "linear-gradient(135deg,#0ea5e9,#0284c7)",
                                        color: "white", fontWeight: 700, fontSize: 14, border: "none", cursor: "pointer",
                                        transition: "background .2s",
                                    }}>{adding === p.id ? "✓ Добавлено" : "🛒 В корзину"}</button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
            <MobileNav cartCount={totalQty} onCartOpen={() => setCartOpen(true)} />
        </div>
    );
}

export default function ProductsPage() {
    return <Suspense fallback={<div style={{ padding: 40, textAlign: "center", color: "#0ea5e9" }}>Загрузка...</div>}><ProductsContent /></Suspense>;
}
