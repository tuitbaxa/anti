"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function AdminLoginPage() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // If already logged in as admin, redirect
        try {
            const u = JSON.parse(localStorage.getItem("current_user") || "null");
            if (u?.role === "admin") window.location.href = "/admin/dashboard";
        } catch { /* empty */ }
    }, []);

    function handleLogin(e: React.FormEvent) {
        e.preventDefault();
        setError("");
        setLoading(true);
        setTimeout(() => {
            if (username === "admin" && password === "market2025") {
                localStorage.setItem("current_user", JSON.stringify({ username: "admin", role: "admin", name: "РђРґРјРёРЅРёСЃС‚СЂР°С‚РѕСЂ" }));
                window.location.href = "/admin/dashboard";
            } else {
                setError("Неверный логин или пароль");
                setLoading(false);
            }
        }, 600);
    }

    return (
        <div style={{ minHeight: "100vh", background: "linear-gradient(135deg,#0f172a,#1e293b)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 20 }}>
            <div style={{ marginBottom: 32, textAlign: "center" }}>
                <div style={{ width: 56, height: 56, borderRadius: 14, background: "linear-gradient(135deg,#0ea5e9,#0284c7)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 900, fontSize: 28, margin: "0 auto 12px" }}>M</div>
                <h1 style={{ color: "white", fontSize: 24, fontWeight: 900, margin: 0 }}>Market UZ Admin</h1>
                <p style={{ color: "#64748b", fontSize: 15, margin: "6px 0 0" }}>Панель управления</p>
            </div>

            <div style={{ width: "100%", maxWidth: 400, background: "#1e293b", borderRadius: 20, padding: 36, border: "1px solid #334155" }}>
                <h2 style={{ color: "white", fontSize: 20, fontWeight: 800, margin: "0 0 24px", textAlign: "center" }}>рџ”ђ Kirish</h2>
                <form onSubmit={handleLogin}>
                    <div style={{ marginBottom: 16 }}>
                        <label style={{ display: "block", color: "#94a3b8", fontSize: 14, fontWeight: 600, marginBottom: 6 }}>Login</label>
                        <input value={username} onChange={e => setUsername(e.target.value)}
                            placeholder="Логин" required autoComplete="username"
                            style={{
                                width: "100%", padding: "13px 16px", borderRadius: 12, boxSizing: "border-box",
                                border: "1.5px solid #334155", background: "#0f172a", color: "white",
                                fontSize: 15, outline: "none",
                            }} />
                    </div>
                    <div style={{ marginBottom: 20 }}>
                        <label style={{ display: "block", color: "#94a3b8", fontSize: 14, fontWeight: 600, marginBottom: 6 }}>Parol</label>
                        <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                            placeholder="вЂўвЂўвЂўвЂўвЂўвЂўвЂўвЂўвЂўвЂў" required autoComplete="current-password"
                            style={{
                                width: "100%", padding: "13px 16px", borderRadius: 12, boxSizing: "border-box",
                                border: "1.5px solid #334155", background: "#0f172a", color: "white",
                                fontSize: 15, outline: "none",
                            }} />
                    </div>

                    {error && (
                        <div style={{ background: "#450a0a", color: "#f87171", padding: "10px 14px", borderRadius: 10, marginBottom: 16, fontSize: 14, fontWeight: 600 }}>
                            вљ пёЏ {error}
                        </div>
                    )}

                    <button type="submit" disabled={loading} style={{
                        width: "100%", padding: "14px", borderRadius: 12,
                        background: loading ? "#0369a1" : "linear-gradient(135deg,#0ea5e9,#0284c7)",
                        color: "white", fontWeight: 700, fontSize: 16, border: "none", cursor: loading ? "not-allowed" : "pointer",
                        transition: "all .2s",
                    }}>
                        {loading ? "вЏі Kirilmoqda..." : "в†’ Kirish"}
                    </button>
                </form>
            </div>

            <Link href="/" style={{ color: "#475569", fontSize: 14, marginTop: 24, textDecoration: "none" }}>в†ђ Bosh sahifaga qaytish</Link>
        </div>
    );
}
