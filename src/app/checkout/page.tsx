"use client";
import { useState } from "react";
import Link from "next/link";

export default function CheckoutPage() {
    const [step, setStep] = useState<1 | 2 | 3>(1);
    const [delivery, setDelivery] = useState<"courier" | "pickup">("courier");
    const [payment, setPayment] = useState<"click" | "payme" | "card" | "cash">("click");
    const [loading, setLoading] = useState(false);
    const [done, setDone] = useState(false);

    function nextStep() {
        if (step < 3) setStep(s => (s + 1) as 1 | 2 | 3);
        else {
            setLoading(true);
            setTimeout(() => { setLoading(false); setDone(true); }, 1500);
        }
    }

    if (done) return (
        <div style={{ minHeight: "100vh", background: "#f5f3ff", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ background: "white", borderRadius: 24, padding: 60, textAlign: "center", boxShadow: "0 12px 48px rgba(109,40,217,.12)", maxWidth: 440 }}>
                <div style={{ fontSize: 72, marginBottom: 16 }}>🎉</div>
                <h1 style={{ fontSize: 26, fontWeight: 900, color: "#1e1b4b", margin: "0 0 8px" }}>Заказ оформлен!</h1>
                <p style={{ color: "#8b5cf6", marginBottom: 8 }}>Номер заказа: <b>#ORD-{Math.floor(Math.random() * 9000) + 1000}</b></p>
                <p style={{ color: "#6b7280", fontSize: 14, marginBottom: 28 }}>Мы отправили подтверждение на ваш номер телефона</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    <Link href="/account" style={{ padding: "12px 28px", borderRadius: 12, background: "linear-gradient(135deg,#7c3aed,#5b21b6)", color: "white", textDecoration: "none", fontWeight: 700 }}>Мои заказы</Link>
                    <Link href="/" style={{ padding: "12px 28px", borderRadius: 12, border: "2px solid #7c3aed", color: "#7c3aed", textDecoration: "none", fontWeight: 700 }}>На главную</Link>
                </div>
            </div>
        </div>
    );

    const steps = ["Доставка", "Оплата", "Подтверждение"];

    return (
        <div style={{ minHeight: "100vh", background: "#f5f3ff" }}>
            {/* Header */}
            <header style={{ background: "white", borderBottom: "1px solid #ede9fe", padding: "16px 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
                    <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg,#7c3aed,#5b21b6)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 900, fontSize: 16 }}>U</div>
                    <span style={{ fontWeight: 900, fontSize: 20, color: "#5b21b6" }}>uzum</span>
                </Link>
                <div style={{ display: "flex", gap: 0 }}>
                    {steps.map((s, i) => (
                        <div key={i} style={{ display: "flex", alignItems: "center" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                <div style={{
                                    width: 28, height: 28, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700,
                                    background: step > i + 1 ? "#10b981" : step === i + 1 ? "#7c3aed" : "#e5e7eb",
                                    color: step >= i + 1 ? "white" : "#9ca3af",
                                }}>{step > i + 1 ? "✓" : i + 1}</div>
                                <span style={{ fontSize: 13, fontWeight: 600, color: step === i + 1 ? "#7c3aed" : "#9ca3af" }}>{s}</span>
                            </div>
                            {i < 2 && <div style={{ width: 40, height: 2, background: step > i + 1 ? "#7c3aed" : "#e5e7eb", margin: "0 8px" }} />}
                        </div>
                    ))}
                </div>
                <span />
            </header>

            <main style={{ maxWidth: 900, margin: "32px auto", padding: "0 20px 80px", display: "grid", gridTemplateColumns: "1fr 340px", gap: 24 }}>
                {/* Form */}
                <div style={{ background: "white", borderRadius: 24, padding: 32, boxShadow: "0 2px 12px rgba(109,40,217,.08)" }}>
                    {step === 1 && (
                        <>
                            <h2 style={{ fontSize: 20, fontWeight: 900, color: "#1e1b4b", margin: "0 0 24px" }}>Адрес доставки</h2>
                            <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
                                {(["courier", "pickup"] as const).map(d => (
                                    <button key={d} onClick={() => setDelivery(d)} style={{
                                        flex: 1, padding: 12, borderRadius: 12, border: delivery === d ? "2px solid #7c3aed" : "2px solid #ddd6fe",
                                        background: delivery === d ? "#f3f0ff" : "white", color: delivery === d ? "#7c3aed" : "#6b7280",
                                        fontWeight: 700, cursor: "pointer", fontSize: 14,
                                    }}>{d === "courier" ? "🚚 Курьером" : "🏪 Самовывоз"}</button>
                                ))}
                            </div>
                            {delivery === "courier" ? (
                                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                                    {[
                                        { label: "Регион", placeholder: "Ташкент" },
                                        { label: "Район", placeholder: "Мирзо-Улугбекский" },
                                        { label: "Улица и дом", placeholder: "ул. Навои, д. 12" },
                                        { label: "Квартира", placeholder: "45" },
                                        { label: "Ориентир", placeholder: "рядом с магазином..." },
                                    ].map((f, i) => (
                                        <div key={i}>
                                            <label style={{ fontSize: 13, color: "#6d28d9", fontWeight: 600, display: "block", marginBottom: 6 }}>{f.label}</label>
                                            <input placeholder={f.placeholder} style={{ width: "100%", padding: "11px 16px", borderRadius: 12, border: "1.5px solid #ddd6fe", fontSize: 14, outline: "none", color: "#1e1b4b" }} />
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                                    {[
                                        { name: "Чиланзар, ул. Фаробий, 56", time: "09:00–21:00" },
                                        { name: "Юнусабад, ТРЦ NEXT, 1-й этаж", time: "10:00–22:00" },
                                        { name: "Мирзо-Улугбек, ул. Амира Темура, 3", time: "09:00–20:00" },
                                    ].map((pt, i) => (
                                        <label key={i} style={{ display: "flex", gap: 12, padding: 14, background: "#faf9ff", borderRadius: 14, cursor: "pointer" }}>
                                            <input type="radio" name="pickup" style={{ accentColor: "#7c3aed" }} defaultChecked={i === 0} />
                                            <div>
                                                <p style={{ margin: "0 0 4px", fontWeight: 600, color: "#1e1b4b", fontSize: 14 }}>{pt.name}</p>
                                                <p style={{ margin: 0, color: "#8b5cf6", fontSize: 12 }}>🕐 {pt.time}</p>
                                            </div>
                                        </label>
                                    ))}
                                </div>
                            )}
                        </>
                    )}

                    {step === 2 && (
                        <>
                            <h2 style={{ fontSize: 20, fontWeight: 900, color: "#1e1b4b", margin: "0 0 24px" }}>Способ оплаты</h2>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                                {[
                                    { id: "click", label: "Click", icon: "💙" },
                                    { id: "payme", label: "Payme", icon: "💚" },
                                    { id: "card", label: "Банк. карта", icon: "💳" },
                                    { id: "cash", label: "Наличными", icon: "💵" },
                                ].map(pm => (
                                    <button key={pm.id} onClick={() => setPayment(pm.id as typeof payment)} style={{
                                        padding: 16, borderRadius: 14,
                                        border: payment === pm.id ? "2px solid #7c3aed" : "2px solid #ddd6fe",
                                        background: payment === pm.id ? "#f3f0ff" : "white",
                                        cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
                                    }}>
                                        <span style={{ fontSize: 32 }}>{pm.icon}</span>
                                        <span style={{ fontWeight: 700, color: payment === pm.id ? "#7c3aed" : "#4b5563" }}>{pm.label}</span>
                                    </button>
                                ))}
                            </div>
                        </>
                    )}

                    {step === 3 && (
                        <>
                            <h2 style={{ fontSize: 20, fontWeight: 900, color: "#1e1b4b", margin: "0 0 24px" }}>Подтверждение заказа</h2>
                            <div style={{ background: "#f5f3ff", borderRadius: 16, padding: 20, display: "flex", flexDirection: "column", gap: 12 }}>
                                <div style={{ display: "flex", justifyContent: "space-between" }}>
                                    <span style={{ color: "#6b7280" }}>Доставка</span>
                                    <span style={{ fontWeight: 600, color: "#1e1b4b" }}>{delivery === "courier" ? "🚚 Курьером" : "🏪 Самовывоз"}</span>
                                </div>
                                <div style={{ display: "flex", justifyContent: "space-between" }}>
                                    <span style={{ color: "#6b7280" }}>Оплата</span>
                                    <span style={{ fontWeight: 600, color: "#1e1b4b" }}>{{ click: "Click", payme: "Payme", card: "Банк. карта", cash: "Наличными" }[payment]}</span>
                                </div>
                            </div>
                        </>
                    )}

                    <button onClick={nextStep} style={{
                        marginTop: 28, width: "100%", padding: 14, borderRadius: 14,
                        background: "linear-gradient(135deg,#7c3aed,#5b21b6)", color: "white",
                        fontWeight: 800, fontSize: 15, border: "none", cursor: "pointer",
                    }}>
                        {loading ? "⏳ Оформление..." : step < 3 ? "Продолжить →" : "✓ Оформить заказ"}
                    </button>
                </div>

                {/* Order summary */}
                <div style={{ background: "white", borderRadius: 24, padding: 24, boxShadow: "0 2px 12px rgba(109,40,217,.08)", alignSelf: "start" }}>
                    <h3 style={{ fontSize: 16, fontWeight: 800, color: "#1e1b4b", margin: "0 0 20px" }}>Ваш заказ</h3>
                    {[{ name: "Samsung Galaxy A54", price: 3_490_000 }, { name: "Nike Air Max 270", price: 890_000 }].map((item, i) => (
                        <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #f3f0ff", fontSize: 14 }}>
                            <span style={{ color: "#4b5563" }}>{item.name} × 1</span>
                            <span style={{ fontWeight: 700, color: "#1e1b4b" }}>{new Intl.NumberFormat("ru-RU").format(item.price)}</span>
                        </div>
                    ))}
                    <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", fontSize: 14 }}>
                        <span style={{ color: "#6b7280" }}>Доставка</span>
                        <span style={{ color: "#10b981", fontWeight: 600 }}>Бесплатно</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 0 0", borderTop: "2px solid #f3f0ff", margin: "4px 0 0" }}>
                        <span style={{ fontWeight: 800, color: "#1e1b4b", fontSize: 16 }}>Итого</span>
                        <span style={{ fontWeight: 900, fontSize: 18, color: "#5b21b6" }}>4 380 000 soʻm</span>
                    </div>
                </div>
            </main>
        </div>
    );
}
