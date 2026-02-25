"use client";
import { useState } from "react";
import Link from "next/link";
import { Navbar, MobileNav } from "@/components/Navbar";
import { CATEGORIES } from "@/lib/data";

type Application = {
    id: string;
    firstName: string;
    lastName: string;
    shopName: string;
    inn: string;
    phone: string;
    email: string;
    city: string;
    category: string;
    description: string;
    monthlyVolume: string;
    status: "new" | "reviewing" | "approved" | "rejected";
    createdAt: string;
};

const CITIES = ["Toshkent", "Samarqand", "Buxoro", "Namangan", "Andijon", "Farg'ona", "Qo'qon", "Nukus", "Urganch", "Termiz", "Jizzax", "Sirdaryo", "Navoiy", "Qarshi", "Guliston"];
const VOLUMES = ["1–10 ta/oy", "10–50 ta/oy", "50–200 ta/oy", "200–1000 ta/oy", "1000+ ta/oy"];

const BENEFITS = [
    { icon: "🚀", title: "Tez boshlash", sub: "24 soat ichida savdo boshlang" },
    { icon: "💰", title: "30 kun komissiyasiz", sub: "Birinchi oy mutlaqo bepul" },
    { icon: "📦", title: "Logistika kiritilgan", sub: "Saqlash, qadoqlash va yetkazib berish" },
    { icon: "📊", title: "Sotuv tahlili", sub: "Batafsil statistika va o'sish vositalari" },
    { icon: "🛡️", title: "Sotuvchi himoyasi", sub: "To'lov kafolati va bahsda yordam" },
    { icon: "🌍", title: "Butun O'zbekiston", sub: "Minglab shahar va tumanlarga yetkazib berish" },
];

export default function SellerRegisterPage() {
    const [form, setForm] = useState({
        firstName: "", lastName: "", shopName: "", inn: "",
        phone: "", email: "", city: "", category: "", description: "", monthlyVolume: "",
    });
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    function set(k: string, v: string) { setForm(f => ({ ...f, [k]: v })); }

    function validate() {
        const e: Record<string, string> = {};
        if (!form.firstName.trim()) e.firstName = "Ism kiritish shart";
        if (!form.lastName.trim()) e.lastName = "Familiya kiritish shart";
        if (!form.shopName.trim()) e.shopName = "Do'kon nomi kiritish shart";
        if (!form.inn.trim()) e.inn = "INN/PINFL kiritish shart";
        if (!form.phone.trim()) e.phone = "Telefon kiritish shart";
        if (!form.email.trim()) e.email = "Email kiritish shart";
        if (!form.city) e.city = "Shahar tanlash shart";
        if (!form.category) e.category = "Kategoriya tanlash shart";
        if (!form.description.trim()) e.description = "Tovar tavsifi kiritish shart";
        if (!form.monthlyVolume) e.monthlyVolume = "Taxminiy hajm tanlash shart";
        setErrors(e);
        return Object.keys(e).length === 0;
    }

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!validate()) return;
        setLoading(true);
        setTimeout(() => {
            const apps: Application[] = JSON.parse(localStorage.getItem("seller_applications") || "[]");
            const newApp: Application = {
                ...form, id: Date.now().toString(),
                status: "new", createdAt: new Date().toISOString(),
            };
            apps.push(newApp);
            localStorage.setItem("seller_applications", JSON.stringify(apps));
            setLoading(false);
            setSubmitted(true);
        }, 800);
    }

    if (submitted) return (
        <div style={{ minHeight: "100vh", background: "#f0f9ff", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ textAlign: "center", background: "white", borderRadius: 24, padding: 60, boxShadow: "0 8px 32px rgba(14,165,233,.12)", maxWidth: 480 }}>
                <div style={{ fontSize: 72, marginBottom: 16 }}>🎉</div>
                <h2 style={{ fontSize: 28, fontWeight: 900, color: "#0f172a", margin: "0 0 12px" }}>Ariza qabul qilindi!</h2>
                <p style={{ color: "#64748b", fontSize: 16, margin: "0 0 8px" }}>
                    <b style={{ color: "#0ea5e9" }}>{form.shopName}</b> uchun ariza muvaffaqiyatli yuborildi.
                </p>
                <p style={{ color: "#64748b", fontSize: 15, margin: "0 0 32px" }}>
                    Admin ko'rib chiqib, tez orada siz bilan bog'lanadi.
                </p>
                <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
                    <Link href="/" style={{
                        padding: "12px 28px", borderRadius: 12, background: "linear-gradient(135deg,#0ea5e9,#0284c7)",
                        color: "white", fontWeight: 700, fontSize: 15, textDecoration: "none",
                    }}>🏠 Bosh sahifa</Link>
                    <Link href="/products" style={{
                        padding: "12px 28px", borderRadius: 12, border: "2px solid #0ea5e9",
                        color: "#0ea5e9", fontWeight: 700, fontSize: 15, textDecoration: "none",
                    }}>🛒 Tovarlar</Link>
                </div>
            </div>
        </div>
    );

    const inp = (v: string, k: string, ph: string, type = "text") => (
        <input type={type} value={v} onChange={e => set(k, e.target.value)} placeholder={ph}
            style={{
                width: "100%", padding: "13px 16px", borderRadius: 12, boxSizing: "border-box",
                border: errors[k] ? "1.5px solid #f87171" : "1.5px solid #bae6fd",
                fontSize: 15, outline: "none", color: "#0f172a",
            }} />
    );

    return (
        <div style={{ minHeight: "100vh", background: "#f0f9ff" }}>
            <Navbar />
            <main style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 20px 100px" }}>
                {/* Hero */}
                <div style={{ textAlign: "center", marginBottom: 40 }}>
                    <span style={{ display: "inline-block", background: "#dcfce7", color: "#16a34a", fontWeight: 700, fontSize: 14, padding: "6px 16px", borderRadius: 20, marginBottom: 16 }}>✅ 12 000+ faol sotuvchi</span>
                    <h1 style={{ fontSize: 40, fontWeight: 900, color: "#0f172a", margin: "0 0 12px" }}>
                        <span style={{ color: "#0ea5e9" }}>Market UZ</span> da sotuvchi bo'ling
                    </h1>
                    <p style={{ color: "#64748b", fontSize: 17, maxWidth: 560, margin: "0 auto" }}>
                        Millionlab xaridorlar sizning tovarlaringizni kutmoqda. Bugun ro'yxatdan o'ting!
                    </p>
                </div>

                {/* Benefits */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 40 }}>
                    {BENEFITS.map((b, i) => (
                        <div key={i} style={{ background: "white", borderRadius: 16, padding: "20px 22px", boxShadow: "0 2px 8px rgba(14,165,233,.07)", display: "flex", gap: 14, alignItems: "flex-start" }}>
                            <span style={{ fontSize: 30 }}>{b.icon}</span>
                            <div>
                                <p style={{ fontWeight: 700, fontSize: 15, margin: "0 0 4px", color: "#0f172a" }}>{b.title}</p>
                                <p style={{ fontSize: 13, color: "#64748b", margin: 0 }}>{b.sub}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Form */}
                <div style={{ background: "white", borderRadius: 24, padding: "36px 40px", boxShadow: "0 4px 20px rgba(14,165,233,.10)", maxWidth: 740, margin: "0 auto" }}>
                    <h2 style={{ fontSize: 26, fontWeight: 900, color: "#0f172a", margin: "0 0 24px" }}>📋 Ariza topshirish</h2>
                    <form onSubmit={handleSubmit}>

                        {/* Row 1 */}
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                            <div>
                                <label style={{ display: "block", fontSize: 14, fontWeight: 600, color: "#0284c7", marginBottom: 6 }}>Ism *</label>
                                {inp(form.firstName, "firstName", "Ali")}
                                {errors.firstName && <p style={{ color: "#dc2626", fontSize: 12, margin: "4px 0 0" }}>{errors.firstName}</p>}
                            </div>
                            <div>
                                <label style={{ display: "block", fontSize: 14, fontWeight: 600, color: "#0284c7", marginBottom: 6 }}>Familiya *</label>
                                {inp(form.lastName, "lastName", "Valiyev")}
                                {errors.lastName && <p style={{ color: "#dc2626", fontSize: 12, margin: "4px 0 0" }}>{errors.lastName}</p>}
                            </div>
                        </div>

                        {/* Row 2 */}
                        <div style={{ marginBottom: 16 }}>
                            <label style={{ display: "block", fontSize: 14, fontWeight: 600, color: "#0284c7", marginBottom: 6 }}>Do'kon / Kompaniya nomi *</label>
                            {inp(form.shopName, "shopName", "Masalan: TechStore UZ")}
                            {errors.shopName && <p style={{ color: "#dc2626", fontSize: 12, margin: "4px 0 0" }}>{errors.shopName}</p>}
                        </div>

                        {/* Row 3 */}
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                            <div>
                                <label style={{ display: "block", fontSize: 14, fontWeight: 600, color: "#0284c7", marginBottom: 6 }}>INN / PINFL *</label>
                                {inp(form.inn, "inn", "123456789")}
                                {errors.inn && <p style={{ color: "#dc2626", fontSize: 12, margin: "4px 0 0" }}>{errors.inn}</p>}
                            </div>
                            <div>
                                <label style={{ display: "block", fontSize: 14, fontWeight: 600, color: "#0284c7", marginBottom: 6 }}>Telefon *</label>
                                {inp(form.phone, "phone", "+998 90 000 00 00", "tel")}
                                {errors.phone && <p style={{ color: "#dc2626", fontSize: 12, margin: "4px 0 0" }}>{errors.phone}</p>}
                            </div>
                        </div>

                        {/* Row 4 */}
                        <div style={{ marginBottom: 16 }}>
                            <label style={{ display: "block", fontSize: 14, fontWeight: 600, color: "#0284c7", marginBottom: 6 }}>Email *</label>
                            {inp(form.email, "email", "example@gmail.com", "email")}
                            {errors.email && <p style={{ color: "#dc2626", fontSize: 12, margin: "4px 0 0" }}>{errors.email}</p>}
                        </div>

                        {/* Row 5 */}
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                            <div>
                                <label style={{ display: "block", fontSize: 14, fontWeight: 600, color: "#0284c7", marginBottom: 6 }}>Shahar / Viloyat *</label>
                                <select value={form.city} onChange={e => set("city", e.target.value)}
                                    style={{ width: "100%", padding: "13px 16px", borderRadius: 12, border: errors.city ? "1.5px solid #f87171" : "1.5px solid #bae6fd", fontSize: 15, outline: "none", background: "white", color: form.city ? "#0f172a" : "#94a3b8" }}>
                                    <option value="">Shahar tanlang</option>
                                    {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                                {errors.city && <p style={{ color: "#dc2626", fontSize: 12, margin: "4px 0 0" }}>{errors.city}</p>}
                            </div>
                            <div>
                                <label style={{ display: "block", fontSize: 14, fontWeight: 600, color: "#0284c7", marginBottom: 6 }}>Asosiy kategoriya *</label>
                                <select value={form.category} onChange={e => set("category", e.target.value)}
                                    style={{ width: "100%", padding: "13px 16px", borderRadius: 12, border: errors.category ? "1.5px solid #f87171" : "1.5px solid #bae6fd", fontSize: 15, outline: "none", background: "white", color: form.category ? "#0f172a" : "#94a3b8" }}>
                                    <option value="">Kategoriya tanlang</option>
                                    {CATEGORIES.map(c => <option key={c.id} value={c.name}>{c.icon} {c.name}</option>)}
                                </select>
                                {errors.category && <p style={{ color: "#dc2626", fontSize: 12, margin: "4px 0 0" }}>{errors.category}</p>}
                            </div>
                        </div>

                        {/* Row 6 */}
                        <div style={{ marginBottom: 16 }}>
                            <label style={{ display: "block", fontSize: 14, fontWeight: 600, color: "#0284c7", marginBottom: 6 }}>Tovar tavsifi *</label>
                            <textarea value={form.description} onChange={e => set("description", e.target.value)}
                                placeholder="Qanday tovarlar sotasiz? Ularning turi, xususiyatlari haqida qisqacha yozing..."
                                rows={4}
                                style={{ width: "100%", padding: "13px 16px", borderRadius: 12, border: errors.description ? "1.5px solid #f87171" : "1.5px solid #bae6fd", fontSize: 15, outline: "none", resize: "vertical", boxSizing: "border-box", fontFamily: "inherit" }} />
                            {errors.description && <p style={{ color: "#dc2626", fontSize: 12, margin: "4px 0 0" }}>{errors.description}</p>}
                        </div>

                        {/* Row 7 */}
                        <div style={{ marginBottom: 28 }}>
                            <label style={{ display: "block", fontSize: 14, fontWeight: 600, color: "#0284c7", marginBottom: 6 }}>Taxminiy oylik sotuv hajmi *</label>
                            <select value={form.monthlyVolume} onChange={e => set("monthlyVolume", e.target.value)}
                                style={{ width: "100%", padding: "13px 16px", borderRadius: 12, border: errors.monthlyVolume ? "1.5px solid #f87171" : "1.5px solid #bae6fd", fontSize: 15, outline: "none", background: "white", color: form.monthlyVolume ? "#0f172a" : "#94a3b8" }}>
                                <option value="">Hajmni tanlang</option>
                                {VOLUMES.map(v => <option key={v} value={v}>{v}</option>)}
                            </select>
                            {errors.monthlyVolume && <p style={{ color: "#dc2626", fontSize: 12, margin: "4px 0 0" }}>{errors.monthlyVolume}</p>}
                        </div>

                        <button type="submit" disabled={loading} style={{
                            width: "100%", padding: "16px", borderRadius: 12,
                            background: loading ? "#93c5fd" : "linear-gradient(135deg,#0ea5e9,#0284c7)",
                            color: "white", fontWeight: 800, fontSize: 17, border: "none", cursor: loading ? "not-allowed" : "pointer",
                            transition: "all .2s", boxShadow: "0 4px 14px rgba(14,165,233,.3)",
                        }}>
                            {loading ? "⏳ Yuborilmoqda..." : "🚀 Ariza topshirish"}
                        </button>
                        <p style={{ textAlign: "center", color: "#94a3b8", fontSize: 13, marginTop: 14 }}>
                            Tugmani bosib, siz platformaning foydalanish shartlari bilan rozisizligingizni bildirасиз
                        </p>
                    </form>
                </div>
            </main>
            <MobileNav />
        </div>
    );
}
