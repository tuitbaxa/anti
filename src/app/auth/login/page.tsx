"use client";
import { useState } from "react";
import Link from "next/link";

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "market2025";

type User = { id: string; firstName: string; lastName: string; username: string; password: string; role: "user" };
function getUsers(): User[] { if (typeof window === "undefined") return []; try { return JSON.parse(localStorage.getItem("market_users") || "[]"); } catch { return []; } }
function saveUsers(u: User[]) { localStorage.setItem("market_users", JSON.stringify(u)); }
function setCurrentUser(u: { username: string; role: string; name: string }) { localStorage.setItem("current_user", JSON.stringify(u)); }

export default function LoginPage() {
    const [mode, setMode] = useState<"login" | "register">("login");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [regUsername, setRegUsername] = useState("");
    const [regPassword, setRegPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    function handleLogin(e: React.FormEvent) {
        e.preventDefault(); setError(""); setLoading(true);
        setTimeout(() => {
            if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
                setCurrentUser({ username: "admin", role: "admin", name: "\u0410\u0434\u043c\u0438\u043d\u0438\u0441\u0442\u0440\u0430\u0442\u043e\u0440" });
                window.location.href = "/admin/dashboard"; return;
            }
            const users = getUsers();
            const found = users.find(u => u.username === username && u.password === password);
            if (found) {
                setCurrentUser({ username: found.username, role: "user", name: `${found.firstName} ${found.lastName}` });
                window.location.href = "/account";
            } else { setError("\u041d\u0435\u0432\u0435\u0440\u043d\u044b\u0439 \u043b\u043e\u0433\u0438\u043d \u0438\u043b\u0438 \u043f\u0430\u0440\u043e\u043b\u044c"); setLoading(false); }
        }, 600);
    }

    function handleRegister(e: React.FormEvent) {
        e.preventDefault(); setError("");
        if (!firstName.trim() || !lastName.trim() || !regUsername.trim() || !regPassword.trim()) { setError("\u0417\u0430\u043f\u043e\u043b\u043d\u0438\u0442\u0435 \u0432\u0441\u0435 \u043f\u043e\u043b\u044f"); return; }
        if (regUsername === ADMIN_USERNAME) { setError("\u042d\u0442\u043e\u0442 \u043b\u043e\u0433\u0438\u043d \u043d\u0435\u0434\u043e\u0441\u0442\u0443\u043f\u0435\u043d"); return; }
        const users = getUsers();
        if (users.find(u => u.username === regUsername)) { setError("\u041f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044c \u0441 \u0442\u0430\u043a\u0438\u043c \u043b\u043e\u0433\u0438\u043d\u043e\u043c \u0443\u0436\u0435 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u0435\u0442"); return; }
        setLoading(true);
        setTimeout(() => {
            const newUser: User = { id: Date.now().toString(), firstName: firstName.trim(), lastName: lastName.trim(), username: regUsername.trim(), password: regPassword, role: "user" };
            saveUsers([...users, newUser]);
            setSuccess(true);
            setTimeout(() => { setSuccess(false); setLoading(false); setMode("login"); setUsername(regUsername.trim()); setPassword(""); }, 1500);
        }, 600);
    }

    const inp: React.CSSProperties = { width: "100%", padding: "13px 16px", borderRadius: 12, border: "1.5px solid #bae6fd", fontSize: 15, outline: "none", color: "#0f172a", boxSizing: "border-box" };
    const lbl: React.CSSProperties = { fontSize: 14, color: "#0284c7", fontWeight: 600, display: "block", marginBottom: 6 };

    return (
        <div style={{ minHeight: "100vh", background: "linear-gradient(135deg,#f0f9ff,#e0f2fe)", display: "flex", flexDirection: "column" }}>
            <header style={{ padding: "20px 32px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
                    <div style={{ width: 38, height: 38, borderRadius: 10, background: "linear-gradient(135deg,#0ea5e9,#0284c7)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 900, fontSize: 20 }}>M</div>
                    <span style={{ fontWeight: 900, fontSize: 22, color: "#0284c7" }}>Market UZ</span>
                </Link>
                <Link href="/" style={{ color: "#0ea5e9", textDecoration: "none", fontSize: 15 }}>\u2190 \u0413\u043b\u0430\u0432\u043d\u0430\u044f</Link>
            </header>
            <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
                <div style={{ width: "100%", maxWidth: 440, background: "white", borderRadius: 24, padding: 40, boxShadow: "0 12px 48px rgba(14,165,233,.14)" }}>
                    <div style={{ display: "flex", marginBottom: 32, background: "#f0f9ff", borderRadius: 14, padding: 4 }}>
                        {(["login", "register"] as const).map(m => (
                            <button key={m} onClick={() => { setMode(m); setError(""); }} style={{ flex: 1, padding: "11px", borderRadius: 10, border: "none", cursor: "pointer", background: mode === m ? "white" : "none", color: mode === m ? "#0284c7" : "#64748b", fontWeight: 700, fontSize: 15, boxShadow: mode === m ? "0 2px 8px rgba(14,165,233,.14)" : "none", transition: "all .2s" }}>{m === "login" ? "\u0412\u043e\u0439\u0442\u0438" : "\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044f"}</button>
                        ))}
                    </div>
                    {mode === "login" ? (
                        <form onSubmit={handleLogin}>
                            <h2 style={{ fontSize: 24, fontWeight: 900, color: "#0f172a", margin: "0 0 6px" }}>\u0414\u043e\u0431\u0440\u043e \u043f\u043e\u0436\u0430\u043b\u043e\u0432\u0430\u0442\u044c!</h2>
                            <p style={{ color: "#64748b", fontSize: 14, margin: "0 0 28px" }}>\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0434\u0430\u043d\u043d\u044b\u0435 \u0434\u043b\u044f \u0432\u0445\u043e\u0434\u0430</p>
                            <div style={{ marginBottom: 16 }}><label style={lbl}>\u041b\u043e\u0433\u0438\u043d</label><input value={username} onChange={e => setUsername(e.target.value)} placeholder="\u041d\u0430\u043f\u0440\u0438\u043c\u0435\u0440: john_doe \u0438\u043b\u0438 admin" required autoComplete="username" style={inp} /></div>
                            <div style={{ marginBottom: 20 }}><label style={lbl}>\u041f\u0430\u0440\u043e\u043b\u044c</label><input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043f\u0430\u0440\u043e\u043b\u044c" required autoComplete="current-password" style={inp} /></div>
                            {error && <div style={{ background: "#fef2f2", color: "#dc2626", padding: "10px 14px", borderRadius: 10, marginBottom: 16, fontSize: 14, fontWeight: 600 }}>&#9888; {error}</div>}
                            <button type="submit" disabled={loading} style={{ width: "100%", padding: 14, borderRadius: 12, background: loading ? "#93c5fd" : "linear-gradient(135deg,#0ea5e9,#0284c7)", color: "white", fontWeight: 700, fontSize: 16, border: "none", cursor: loading ? "not-allowed" : "pointer", transition: "all .2s" }}>{loading ? "\u0412\u0445\u043e\u0434..." : "\u2192 \u0412\u043e\u0439\u0442\u0438"}</button>
                        </form>
                    ) : (
                        <form onSubmit={handleRegister}>
                            <h2 style={{ fontSize: 24, fontWeight: 900, color: "#0f172a", margin: "0 0 6px" }}>\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044f</h2>
                            <p style={{ color: "#64748b", fontSize: 14, margin: "0 0 24px" }}>\u0421\u043e\u0437\u0434\u0430\u043d\u0438\u0435 \u043d\u043e\u0432\u043e\u0433\u043e \u0430\u043a\u043a\u0430\u0443\u043d\u0442\u0430</p>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
                                <div><label style={lbl}>\u0418\u043c\u044f</label><input value={firstName} onChange={e => setFirstName(e.target.value)} placeholder="\u0410\u043b\u0438" required style={{ ...inp, padding: "13px 14px" }} /></div>
                                <div><label style={lbl}>\u0424\u0430\u043c\u0438\u043b\u0438\u044f</label><input value={lastName} onChange={e => setLastName(e.target.value)} placeholder="\u0412\u0430\u043b\u0438\u0435\u0432" required style={{ ...inp, padding: "13px 14px" }} /></div>
                            </div>
                            <div style={{ marginBottom: 16 }}><label style={lbl}>\u041b\u043e\u0433\u0438\u043d</label><input value={regUsername} onChange={e => setRegUsername(e.target.value)} placeholder="ali_valiev" required style={inp} /></div>
                            <div style={{ marginBottom: 20 }}><label style={lbl}>\u041f\u0430\u0440\u043e\u043b\u044c</label><input type="password" value={regPassword} onChange={e => setRegPassword(e.target.value)} placeholder="\u041c\u0438\u043d\u0438\u043c\u0443\u043c 6 \u0441\u0438\u043c\u0432\u043e\u043b\u043e\u0432" required minLength={6} style={inp} /></div>
                            {error && <div style={{ background: "#fef2f2", color: "#dc2626", padding: "10px 14px", borderRadius: 10, marginBottom: 16, fontSize: 14, fontWeight: 600 }}>&#9888; {error}</div>}
                            {success && <div style={{ background: "#f0fdf4", color: "#16a34a", padding: "10px 14px", borderRadius: 10, marginBottom: 16, fontSize: 14, fontWeight: 600 }}>&#9989; \u0410\u043a\u043a\u0430\u0443\u043d\u0442 \u0441\u043e\u0437\u0434\u0430\u043d! \u0412\u043e\u0439\u0434\u0438\u0442\u0435...</div>}
                            <button type="submit" disabled={loading} style={{ width: "100%", padding: 14, borderRadius: 12, background: loading ? "#93c5fd" : "linear-gradient(135deg,#0ea5e9,#0284c7)", color: "white", fontWeight: 700, fontSize: 16, border: "none", cursor: loading ? "not-allowed" : "pointer" }}>{loading ? "\u0421\u043e\u0445\u0440\u0430\u043d\u0435\u043d\u0438\u0435..." : "\u2713 \u0421\u043e\u0437\u0434\u0430\u0442\u044c \u0430\u043a\u043a\u0430\u0443\u043d\u0442"}</button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
