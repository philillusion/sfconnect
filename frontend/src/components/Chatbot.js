import React, { useState } from "react";
import { api } from "../api";

export default function Chatbot() {
    const [messages, setMessages] = useState([
        { from: "bot", text: "Hi — ask me about counts or top accounts. Example: 'how many accounts' or 'top accounts'." }
    ]);
    const [text, setText] = useState("");

    async function send() {
        if (!text.trim()) return;
        const userMsg = { from: "user", text };
        setMessages(m => [...m, userMsg]);
        setText("");

        // simple rule-based intelligence
        const lower = text.toLowerCase();
        if (lower.includes("how many") && lower.includes("account")) {
            try {
                const c = await api.counts();
                setMessages(m => [...m, { from: "bot", text: `Accounts: ${c.accounts}, Contacts: ${c.contacts}, Deals: ${c.deals}` }]);
            } catch (err) {
                setMessages(m => [...m, { from: "bot", text: "Sorry, can't fetch counts." }]);
            }
            return;
        }
        if (lower.includes("top account") || lower.includes("top accounts")) {
            try {
                const a = await api.analytics();
                const top = (a.topAccounts || []).slice(0, 5).map(t => `${t.name} (${t.count})`).join(", ") || "None";
                setMessages(m => [...m, { from: "bot", text: `Top accounts: ${top}` }]);
            } catch (err) {
                setMessages(m => [...m, { from: "bot", text: "Sorry, can't fetch analytics." }]);
            }
            return;
        }

        // fallback
        setMessages(m => [...m, { from: "bot", text: "I can answer counts or top accounts. Try 'how many accounts'." }]);
    }

    return (
        <div>
            <div className="card" style={{ minHeight: 300, display: "flex", flexDirection: "column" }}>
                <div style={{ flex: 1, overflow: "auto", padding: 8 }}>
                    {messages.map((m, i) => (
                        <div key={i} style={{ marginBottom: 8, textAlign: m.from === "bot" ? "left" : "right" }}>
                            <div style={{ display: "inline-block", padding: "8px 12px", borderRadius: 8, background: m.from === "bot" ? "#eef2ff" : "#dbeafe" }}>
                                <strong style={{ display: "block", fontSize: 12 }}>{m.from}</strong>
                                <div>{m.text}</div>
                            </div>
                        </div>
                    ))}
                </div>
                <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
                    <input className="input" value={text} onChange={e => setText(e.target.value)} onKeyDown={e => { if (e.key === "Enter") send(); }} placeholder="Ask something..." />
                    <button className="button" onClick={send}>Send</button>
                </div>
            </div>
        </div>
    );
}
