"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Navbar, MobileNav } from "@/components/Navbar";

const ORDERS = [
    {
        id: "#ORD-2847",
        date: "18 февраля 2025",
        status: "Доставлен",
        items: 2,
        total: 3_790_000,
        color: "#10b981",
        products: ["Samsung Galaxy A54 5G", "Кабель USB-C (3 шт)"],
        address: "г. Ташкент, ул. Амира Темура, 15, кв. 42",
    },
    {
        id: "#ORD-2741",
        date: "5 февраля 2025",
        status: "В пути",
        items: 1,
        total: 890_000,
        color: "#f59e0b",
        products: ["Nike Air Max 270"],
        address: "г. Ташкент, ул. Амира Темура, 15, кв. 42",
    },
    {
        id: "#ORD-2699",
        date: "28 января 2025",
        status: "Обрабатывается",
        items: 3,
        total: 6_340_000,
        color: "#64748b",
        products: ["Dyson V15 Detect", "Термокружка 500мл", "LED лампы (6 шт)"],
        address: "г. Ташкент, ул. Амира Темура, 15, кв. 42",
    },
];

const SIDEBAR = [
    { icon: "📦", label: "Мои заказы", href: "/account" },
    { icon: "❤️", label: "Избранное", href: "/wishlist" },
    { icon: "📍", label: "Адреса", href: null },
    { icon: "💳", label: "Способы оплаты", href: null },
    { icon: "🔔", label: "Уведомления", href: null },
    { icon: "⚙️", label: "Настройки", href: null },
];

export default function AccountPage() {
    const [toast, setToast] = useState("");
    const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
    const [userName, setUserName] = useState("Гость");
    const router = useRouter();

    useEffect(() => {
        try {
            const u = JSON.parse(localStorage.getItem("current_user") || "null");
            if (u?.name) setUserName(u.name);
        } catch { /* empty */ }
    }, []);

    function showToast(msg: string) {
        setToast(msg);
        setTimeout(() => setToast(""), 2800);
    }

    return (
        <div style={{ minHeight: "100vh", background: "#f0f9ff" }}>
            <Navbar />

            {/* Toast */}
            {toast && (
                <div style={{
                    position: "fixed", top: 80, right: 24, zIndex: 9999,
                    background: "#0f172a", color: "white", padding: "12px 20px",
                    borderRadius: 12, fontWeight: 600, fontSize: 14,
                    boxShadow: "0 8px 24px rgba(0,0,0,.2)", animation: "slideIn .2s ease",
                }}>{toast}</div>
            )}

            <main style={{ maxWidth: 1180, margin: "0 auto", padding: "28px 20px 100px", display: "grid", gridTemplateColumns: "240px 1fr", gap: 20 }}>

                {/* ── SIDEBAR ── */}
                <aside>
                    {/* Profile card */}
                    <div style={{ background: "linear-gradient(135deg, #0ea5e9, #0284c7)", borderRadius: 20, padding: 22, textAlign: "center", marginBottom: 14, color: "white" }}>
                        <div style={{ width: 60, height: 60, borderRadius: "50%", background: "rgba(255,255,255,.25)", margin: "0 auto 10px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26 }}>👤</div>
                        <p style={{ fontWeight: 800, fontSize: 15, margin: 0 }}>{userName}</p>
                    </div>

                    {/* Nav links */}
                    <div style={{ background: "white", borderRadius: 18, padding: 8, boxShadow: "0 2px 8px rgba(14,165,233,.08)" }}>
                        {SIDEBAR.map(item => (
                            <div key={item.label}>
                                {item.href ? (
                                    <Link href={item.href} style={{
                                        display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
                                        textDecoration: "none", color: "#475569", borderRadius: 12,
                                        fontWeight: 600, fontSize: 13,
                                    }}
                                        onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.background = "#f0f9ff"}
                                        onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.background = "none"}
                                    >
                                        <span style={{ fontSize: 18 }}>{item.icon}</span>
                                        {item.label}
                                    </Link>
                                ) : (
                                    <button onClick={() => showToast(`«${item.label}» скоро будет доступно!`)} style={{
                                        display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
                                        color: "#475569", borderRadius: 12, background: "none", border: "none",
                                        fontWeight: 600, fontSize: 13, cursor: "pointer", width: "100%", textAlign: "left",
                                    }}
                                        onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.background = "#f0f9ff"}
                                        onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.background = "none"}
                                    >
                                        <span style={{ fontSize: 18 }}>{item.icon}</span>
                                        {item.label}
                                    </button>
                                )}
                            </div>
                        ))}
                        <div style={{ margin: "6px 10px", borderTop: "1px solid #e0f2fe" }} />
                        <button onClick={() => { localStorage.removeItem("current_user"); router.push("/auth/login"); }} style={{
                            display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
                            color: "#ef4444", borderRadius: 12, background: "none", border: "none",
                            fontWeight: 600, fontSize: 13, cursor: "pointer", width: "100%", textAlign: "left",
                        }}>
                            <span style={{ fontSize: 18 }}>🚪</span>
                            Выйти
                        </button>
                    </div>
                </aside>

                {/* ── MAIN CONTENT ── */}
                <section>
                    <h1 style={{ fontSize: 22, fontWeight: 900, color: "#0f172a", margin: "0 0 18px" }}>Мои заказы</h1>

                    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                        {ORDERS.map(order => (
                            <div key={order.id} style={{ background: "white", borderRadius: 18, padding: 20, boxShadow: "0 2px 8px rgba(14,165,233,.07)" }}>
                                {/* Order header */}
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                                    <div>
                                        <p style={{ fontWeight: 800, fontSize: 15, color: "#0f172a", margin: "0 0 4px" }}>{order.id}</p>
                                        <p style={{ fontSize: 12, color: "#64748b", margin: 0 }}>
                                            {order.date} · {order.items} {order.items === 1 ? "товар" : order.items < 5 ? "товара" : "товаров"}
                                        </p>
                                    </div>
                                    <div style={{ textAlign: "right" }}>
                                        <span style={{
                                            display: "inline-block", padding: "3px 12px", borderRadius: 20,
                                            background: order.color + "18", color: order.color,
                                            fontSize: 12, fontWeight: 700, marginBottom: 6,
                                        }}>{order.status}</span>
                                        <p style={{ fontWeight: 800, fontSize: 15, color: "#0f172a", margin: 0 }}>
                                            {new Intl.NumberFormat("ru-RU").format(order.total)} soʻm
                                        </p>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                                    <button onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)} style={{
                                        padding: "7px 16px", borderRadius: 9,
                                        border: "1.5px solid #bae6fd", background: expandedOrder === order.id ? "#e0f2fe" : "white",
                                        color: "#0ea5e9", fontWeight: 600, fontSize: 12, cursor: "pointer",
                                    }}>
                                        {expandedOrder === order.id ? "Скрыть ▲" : "Подробнее ▼"}
                                    </button>
                                    {order.status === "Доставлен" && (
                                        <button onClick={() => showToast("Спасибо! Отзыв принят ✅")} style={{
                                            padding: "7px 16px", borderRadius: 9,
                                            border: "1.5px solid #bbf7d0", background: "white",
                                            color: "#10b981", fontWeight: 600, fontSize: 12, cursor: "pointer",
                                        }}>Оставить отзыв ⭐</button>
                                    )}
                                    {order.status === "В пути" && (
                                        <button onClick={() => showToast("Отслеживание: в пути с 06:00 📦")} style={{
                                            padding: "7px 16px", borderRadius: 9,
                                            border: "1.5px solid #fde68a", background: "white",
                                            color: "#f59e0b", fontWeight: 600, fontSize: 12, cursor: "pointer",
                                        }}>Отследить 📍</button>
                                    )}
                                </div>

                                {/* Expanded details */}
                                {expandedOrder === order.id && (
                                    <div style={{ marginTop: 14, padding: 14, background: "#f0f9ff", borderRadius: 12, borderLeft: "3px solid #0ea5e9" }}>
                                        <p style={{ fontWeight: 700, fontSize: 12, color: "#0284c7", margin: "0 0 8px" }}>Состав заказа:</p>
                                        {order.products.map((p, i) => (
                                            <p key={i} style={{ fontSize: 12, color: "#475569", margin: "0 0 3px" }}>• {p}</p>
                                        ))}
                                        <p style={{ fontWeight: 700, fontSize: 12, color: "#0284c7", margin: "10px 0 4px" }}>Адрес доставки:</p>
                                        <p style={{ fontSize: 12, color: "#475569", margin: 0 }}>📍 {order.address}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            </main>

            <MobileNav />
        </div>
    );
}
