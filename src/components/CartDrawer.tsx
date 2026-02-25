"use client";
import Link from "next/link";

type CartItem = { id: string; name: string; price: number; img: string; qty: number };

export function CartDrawer({ cart, open, onClose, onUpdate }: {
    cart: CartItem[];
    open: boolean;
    onClose: () => void;
    onUpdate: (cart: CartItem[]) => void;
}) {
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const totalQty = cart.reduce((s, i) => s + i.qty, 0);

    function setQty(id: string, qty: number) {
        if (qty <= 0) onUpdate(cart.filter(i => i.id !== id));
        else onUpdate(cart.map(i => i.id === id ? { ...i, qty } : i));
    }

    if (!open) return null;
    return (
        <>
            <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.4)", zIndex: 200 }} />
            <div style={{
                position: "fixed", right: 0, top: 0, bottom: 0, width: 400, maxWidth: "100vw",
                background: "white", zIndex: 201, display: "flex", flexDirection: "column",
                boxShadow: "-8px 0 40px rgba(14,165,233,.14)",
            }}>
                {/* header */}
                <div style={{ padding: "18px 20px", borderBottom: "1px solid #e0f2fe", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <b style={{ fontSize: 17, color: "#0f172a" }}>🛒 Корзина ({totalQty})</b>
                    <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 22, cursor: "pointer", color: "#0ea5e9" }}>✕</button>
                </div>

                {/* items */}
                <div style={{ flex: 1, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 10 }}>
                    {cart.length === 0 ? (
                        <div style={{ textAlign: "center", paddingTop: 60 }}>
                            <div style={{ fontSize: 60, marginBottom: 12 }}>🛒</div>
                            <p style={{ fontWeight: 700, fontSize: 15, color: "#0f172a", margin: "0 0 6px" }}>Корзина пуста</p>
                            <p style={{ color: "#64748b", fontSize: 13, margin: "0 0 20px" }}>Добавьте товары из каталога</p>
                            <Link href="/products" onClick={onClose} style={{
                                display: "inline-block", padding: "10px 24px", borderRadius: 10,
                                background: "linear-gradient(135deg,#0ea5e9,#0284c7)", color: "white",
                                textDecoration: "none", fontWeight: 700,
                            }}>Перейти в каталог</Link>
                        </div>
                    ) : cart.map(item => (
                        <div key={item.id} style={{ display: "flex", gap: 12, background: "#f0f9ff", borderRadius: 12, padding: 10 }}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={item.img} alt={item.name} style={{ width: 64, height: 64, objectFit: "cover", borderRadius: 8, flexShrink: 0 }} />
                            <div style={{ flex: 1, minWidth: 0 }}>
                                <p style={{ fontSize: 12, fontWeight: 600, color: "#0f172a", margin: "0 0 4px", overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>{item.name}</p>
                                <p style={{ fontSize: 13, fontWeight: 800, color: "#0284c7", margin: 0 }}>{new Intl.NumberFormat("ru-RU").format(item.price)} soʻm</p>
                                <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
                                    <button onClick={() => setQty(item.id, item.qty - 1)}
                                        style={{ width: 26, height: 26, borderRadius: 7, border: "1.5px solid #bae6fd", background: "white", cursor: "pointer", fontWeight: 700, fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center", color: "#0ea5e9" }}>−</button>
                                    <span style={{ fontWeight: 800, minWidth: 20, textAlign: "center" }}>{item.qty}</span>
                                    <button onClick={() => setQty(item.id, item.qty + 1)}
                                        style={{ width: 26, height: 26, borderRadius: 7, border: "1.5px solid #bae6fd", background: "white", cursor: "pointer", fontWeight: 700, fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center", color: "#0ea5e9" }}>+</button>
                                    <button onClick={() => setQty(item.id, 0)} style={{ marginLeft: "auto", background: "none", border: "none", cursor: "pointer", color: "#f87171", fontSize: 18 }}>🗑</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* footer */}
                {cart.length > 0 && (
                    <div style={{ padding: 16, borderTop: "1px solid #e0f2fe" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                            <span style={{ color: "#64748b", fontWeight: 600 }}>Итого:</span>
                            <b style={{ fontSize: 19, color: "#0f172a" }}>{new Intl.NumberFormat("ru-RU").format(total)} soʻm</b>
                        </div>
                        <Link href="/checkout" onClick={onClose} style={{
                            display: "block", width: "100%", padding: 13, borderRadius: 12,
                            background: "linear-gradient(135deg,#0ea5e9,#0284c7)", color: "white",
                            textDecoration: "none", fontWeight: 700, fontSize: 14, textAlign: "center",
                        }}>Оформить заказ →</Link>
                        <p style={{ fontSize: 11, color: "#94a3b8", textAlign: "center", marginTop: 8 }}>Бесплатная доставка от 200 000 soʻm</p>
                    </div>
                )}
            </div>
        </>
    );
}
