"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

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

const STATUS_LABELS: Record<string, { label: string; color: string; bg: string }> = {
    new: { label: "Yangi", color: "#1d4ed8", bg: "#dbeafe" },
    reviewing: { label: "Ko'rib chiqilmoqda", color: "#92400e", bg: "#fef3c7" },
    approved: { label: "Tasdiqlangan", color: "#065f46", bg: "#d1fae5" },
    rejected: { label: "Rad etilgan", color: "#991b1b", bg: "#fee2e2" },
};

export default function AdminDashboard() {
    const router = useRouter();
    const [apps, setApps] = useState<Application[]>([]);
    const [selected, setSelected] = useState<Application | null>(null);
    const [filter, setFilter] = useState<"all" | "new" | "reviewing" | "approved" | "rejected">("all");
    const [adminName, setAdminName] = useState("Администратор");

    useEffect(() => {
        // Auth check
        try {
            const u = JSON.parse(localStorage.getItem("current_user") || "null");
            if (!u || u.role !== "admin") { router.replace("/admin"); return; }
            setAdminName(u.name || "Администратор");
        } catch { router.replace("/admin"); return; }

        loadApps();
    }, [router]);

    function loadApps() {
        try {
            const data = JSON.parse(localStorage.getItem("seller_applications") || "[]");
            setApps(data.sort((a: Application, b: Application) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
        } catch { setApps([]); }
    }

    function updateStatus(id: string, status: Application["status"]) {
        const updated = apps.map(a => a.id === id ? { ...a, status } : a);
        setApps(updated);
        localStorage.setItem("seller_applications", JSON.stringify(updated));
        if (selected?.id === id) setSelected(prev => prev ? { ...prev, status } : null);
    }

    function deleteApp(id: string) {
        if (!confirm("Arizani o'chirishni tasdiqlaysizmi?")) return;
        const updated = apps.filter(a => a.id !== id);
        setApps(updated);
        localStorage.setItem("seller_applications", JSON.stringify(updated));
        if (selected?.id === id) setSelected(null);
    }

    function logout() {
        localStorage.removeItem("current_user");
        router.push("/admin");
    }

    const counts = {
        all: apps.length,
        new: apps.filter(a => a.status === "new").length,
        reviewing: apps.filter(a => a.status === "reviewing").length,
        approved: apps.filter(a => a.status === "approved").length,
        rejected: apps.filter(a => a.status === "rejected").length,
    };

    const filtered = filter === "all" ? apps : apps.filter(a => a.status === filter);

    function fmt(iso: string) {
        const d = new Date(iso);
        return d.toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
    }

    return (
        <div style={{ minHeight: "100vh", background: "#0f172a", fontFamily: "Inter, sans-serif" }}>
            {/* Topbar */}
            <header style={{ background: "#1e293b", borderBottom: "1px solid #334155", padding: "0 28px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 34, height: 34, borderRadius: 10, background: "linear-gradient(135deg,#0ea5e9,#0284c7)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 900, fontSize: 18 }}>M</div>
                    <span style={{ color: "white", fontWeight: 800, fontSize: 17 }}>Market UZ</span>
                    <span style={{ color: "#475569", fontSize: 14 }}>/ Admin panel</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <span style={{ color: "#94a3b8", fontSize: 14 }}>👤 {adminName}</span>
                    <Link href="/" style={{ color: "#64748b", fontSize: 13, textDecoration: "none" }}>🏠 Sayt</Link>
                    <button onClick={logout} style={{ padding: "7px 16px", borderRadius: 8, background: "#450a0a", border: "1px solid #7f1d1d", color: "#f87171", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                        ⬅ Chiqish
                    </button>
                </div>
            </header>

            <div style={{ padding: "28px 28px 60px" }}>
                {/* Stats */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 14, marginBottom: 28 }}>
                    {(["all", "new", "reviewing", "approved", "rejected"] as const).map(k => {
                        const s = STATUS_LABELS[k] || { label: "Hammasi", color: "#e2e8f0", bg: "#1e293b" };
                        const isAll = k === "all";
                        return (
                            <button key={k} onClick={() => setFilter(k)} style={{
                                background: filter === k ? (isAll ? "#0284c7" : s.bg) : "#1e293b",
                                border: `1px solid ${filter === k ? (isAll ? "#0ea5e9" : s.color) : "#334155"}`,
                                borderRadius: 14, padding: "18px 20px", cursor: "pointer", textAlign: "left", transition: "all .2s",
                            }}>
                                <p style={{ fontSize: 28, fontWeight: 900, margin: "0 0 4px", color: filter === k && !isAll ? s.color : "white" }}>{counts[k]}</p>
                                <p style={{ fontSize: 13, margin: 0, color: filter === k ? (isAll ? "rgba(255,255,255,.8)" : s.color) : "#64748b" }}>
                                    {isAll ? "Jami arizalar" : s.label}
                                </p>
                            </button>
                        );
                    })}
                </div>

                {/* Table */}
                <div style={{ background: "#1e293b", borderRadius: 16, border: "1px solid #334155", overflow: "hidden" }}>
                    <div style={{ padding: "18px 24px", borderBottom: "1px solid #334155", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <h2 style={{ color: "white", fontSize: 17, fontWeight: 700, margin: 0 }}>
                            📋 Sotuvchi arizalari
                            {filter !== "all" && <span style={{ color: "#64748b", fontWeight: 400, fontSize: 14, marginLeft: 8 }}>— {STATUS_LABELS[filter]?.label}</span>}
                        </h2>
                        <span style={{ color: "#64748b", fontSize: 13 }}>{filtered.length} ta ariza</span>
                    </div>

                    {filtered.length === 0 ? (
                        <div style={{ textAlign: "center", padding: "60px 20px" }}>
                            <div style={{ fontSize: 48, marginBottom: 12 }}>📭</div>
                            <p style={{ color: "#64748b", fontSize: 16 }}>Arizalar yo'q</p>
                        </div>
                    ) : (
                        <div style={{ overflowX: "auto" }}>
                            <table style={{ width: "100%", borderCollapse: "collapse" }}>
                                <thead>
                                    <tr style={{ background: "#0f172a" }}>
                                        {["Sana", "F.I.O.", "Do'kon", "Telefon", "Kategoriya", "Shahar", "Hajm", "Status", "Amallar"].map(h => (
                                            <th key={h} style={{ padding: "12px 16px", textAlign: "left", color: "#64748b", fontSize: 13, fontWeight: 600, whiteSpace: "nowrap" }}>{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {filtered.map((app, i) => {
                                        const s = STATUS_LABELS[app.status];
                                        return (
                                            <tr key={app.id} style={{ borderTop: "1px solid #334155", background: i % 2 === 0 ? "transparent" : "#0f172a1a" }}>
                                                <td style={{ padding: "14px 16px", color: "#64748b", fontSize: 13, whiteSpace: "nowrap" }}>{fmt(app.createdAt)}</td>
                                                <td style={{ padding: "14px 16px", color: "white", fontSize: 14, fontWeight: 600 }}>{app.firstName} {app.lastName}</td>
                                                <td style={{ padding: "14px 16px", color: "#0ea5e9", fontSize: 14, fontWeight: 600 }}>{app.shopName}</td>
                                                <td style={{ padding: "14px 16px", color: "#94a3b8", fontSize: 13 }}>{app.phone}</td>
                                                <td style={{ padding: "14px 16px", color: "#94a3b8", fontSize: 13 }}>{app.category}</td>
                                                <td style={{ padding: "14px 16px", color: "#94a3b8", fontSize: 13 }}>{app.city}</td>
                                                <td style={{ padding: "14px 16px", color: "#94a3b8", fontSize: 13, whiteSpace: "nowrap" }}>{app.monthlyVolume}</td>
                                                <td style={{ padding: "14px 16px" }}>
                                                    <span style={{ padding: "4px 10px", borderRadius: 8, fontSize: 12, fontWeight: 700, color: s.color, background: s.bg }}>
                                                        {s.label}
                                                    </span>
                                                </td>
                                                <td style={{ padding: "14px 16px", whiteSpace: "nowrap" }}>
                                                    <div style={{ display: "flex", gap: 6 }}>
                                                        <button onClick={() => setSelected(app)} style={{
                                                            padding: "5px 10px", borderRadius: 7, background: "#1d4ed815", border: "1px solid #1d4ed8",
                                                            color: "#60a5fa", fontSize: 12, cursor: "pointer", fontWeight: 600,
                                                        }}>👁 Ko'rish</button>
                                                        {app.status !== "approved" && (
                                                            <button onClick={() => updateStatus(app.id, "approved")} style={{
                                                                padding: "5px 10px", borderRadius: 7, background: "#065f4615", border: "1px solid #065f46",
                                                                color: "#34d399", fontSize: 12, cursor: "pointer", fontWeight: 600,
                                                            }}>✓</button>
                                                        )}
                                                        {app.status !== "rejected" && (
                                                            <button onClick={() => updateStatus(app.id, "rejected")} style={{
                                                                padding: "5px 10px", borderRadius: 7, background: "#99090915", border: "1px solid #991b1b",
                                                                color: "#f87171", fontSize: 12, cursor: "pointer", fontWeight: 600,
                                                            }}>✗</button>
                                                        )}
                                                        <button onClick={() => deleteApp(app.id)} style={{
                                                            padding: "5px 10px", borderRadius: 7, background: "#33333315", border: "1px solid #475569",
                                                            color: "#94a3b8", fontSize: 12, cursor: "pointer", fontWeight: 600,
                                                        }}>🗑</button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>

            {/* Detail Modal */}
            {selected && (
                <div onClick={() => setSelected(null)} style={{
                    position: "fixed", inset: 0, background: "rgba(0,0,0,.7)", zIndex: 1000,
                    display: "flex", alignItems: "center", justifyContent: "center", padding: 20,
                }}>
                    <div onClick={e => e.stopPropagation()} style={{
                        background: "#1e293b", borderRadius: 20, padding: 32, width: "100%", maxWidth: 560,
                        border: "1px solid #334155", maxHeight: "90vh", overflowY: "auto",
                    }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
                            <div>
                                <h2 style={{ color: "white", fontSize: 20, fontWeight: 800, margin: "0 0 4px" }}>{selected.shopName}</h2>
                                <p style={{ color: "#94a3b8", fontSize: 14, margin: 0 }}>{selected.firstName} {selected.lastName}</p>
                            </div>
                            <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", color: "#64748b", fontSize: 22, cursor: "pointer", padding: 0 }}>✕</button>
                        </div>

                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 20 }}>
                            {[
                                ["📞 Telefon", selected.phone],
                                ["📧 Email", selected.email],
                                ["🏙 Shahar", selected.city],
                                ["🏷 Kategoriya", selected.category],
                                ["🆔 INN/PINFL", selected.inn],
                                ["📦 Oylik hajm", selected.monthlyVolume],
                            ].map(([label, val]) => (
                                <div key={label as string} style={{ background: "#0f172a", borderRadius: 12, padding: "12px 16px" }}>
                                    <p style={{ color: "#64748b", fontSize: 12, margin: "0 0 4px" }}>{label}</p>
                                    <p style={{ color: "white", fontSize: 14, fontWeight: 600, margin: 0 }}>{val}</p>
                                </div>
                            ))}
                        </div>

                        <div style={{ background: "#0f172a", borderRadius: 12, padding: "14px 16px", marginBottom: 20 }}>
                            <p style={{ color: "#64748b", fontSize: 12, margin: "0 0 6px" }}>📝 Tovar tavsifi</p>
                            <p style={{ color: "#e2e8f0", fontSize: 14, margin: 0, lineHeight: 1.7 }}>{selected.description}</p>
                        </div>

                        <div style={{ background: "#0f172a", borderRadius: 12, padding: "12px 16px", marginBottom: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <span style={{ color: "#64748b", fontSize: 13 }}>📅 Ariza sanasi</span>
                            <span style={{ color: "#94a3b8", fontSize: 13 }}>{fmt(selected.createdAt)}</span>
                        </div>

                        {/* Status buttons */}
                        <p style={{ color: "#64748b", fontSize: 13, margin: "0 0 10px", fontWeight: 600 }}>Status o'zgartirish:</p>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
                            {(["new", "reviewing", "approved", "rejected"] as const).map(st => {
                                const s = STATUS_LABELS[st];
                                const active = selected.status === st;
                                return (
                                    <button key={st} onClick={() => updateStatus(selected.id, st)} style={{
                                        padding: "10px 14px", borderRadius: 10,
                                        background: active ? s.bg : "transparent",
                                        border: `1.5px solid ${active ? s.color : "#334155"}`,
                                        color: active ? s.color : "#64748b",
                                        fontWeight: 700, fontSize: 13, cursor: "pointer", transition: "all .15s",
                                    }}>
                                        {active ? "✓ " : ""}{s.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
