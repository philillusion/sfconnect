// src/components/ListPage.js
import React, { useEffect, useState } from "react";
import { api } from "../api";

const resourceFields = {
    accounts: ["name", "industry", "phone", "website", "billingAddress", "type", "annualRevenue", "accountOwner"],
    contacts: ["firstName", "lastName", "email", "phone", "accountId", "title", "department"],
    leads: ["firstName", "lastName", "email", "phone", "company", "status", "source"],
    deals: ["name", "stage", "amount", "closeDate", "accountId"],
    cases: ["subject", "status", "priority", "contactId", "description"]
};

function QuickCreate({ resource, onCreate }) {
    const fields = resourceFields[resource] || ["name"];
    const initial = Object.fromEntries(fields.map(f => [f, ""]));
    const [form, setForm] = useState(initial);

    useEffect(() => setForm(initial), [resource]);

    function setField(k, v) { setForm(s => ({ ...s, [k]: v })); }

    return (
        <div className="card">
            <h4>Create {resource.slice(0, 1).toUpperCase() + resource.slice(1)}</h4>
            <div className="detail" style={{ gridTemplateColumns: "repeat(2,1fr)" }}>
                {fields.map(f => (
                    <div key={f} className="form-row">
                        <label className="label">{f}</label>
                        <input className="input" value={form[f] || ""} onChange={e => setField(f, e.target.value)} />
                    </div>
                ))}
            </div>
            <div style={{ marginTop: 8 }}>
                <button className="button" onClick={() => { onCreate(form); setForm(initial); }}>Create</button>
            </div>
        </div>
    );
}

export default function ListPage({ resource, onOpenDetail }) {
    const [items, setItems] = useState([]);
    const [q, setQ] = useState("");
    const [filterField, setFilterField] = useState("");
    const [filterVal, setFilterVal] = useState("");
    const fields = resourceFields[resource] || ["name"];

    async function load() {
        try {
            const data = await api.list(resource);
            setItems(Array.isArray(data) ? data : []);
        } catch (err) {
            alert("Failed to load: " + err.message);
        }
    }

    useEffect(() => { load(); }, [resource]);

    async function handleCreate(body) {
        try {
            await api.create(resource, body);
            load();
        } catch (err) {
            alert(err.message);
        }
    }

    async function handleDelete(id) {
        if (!window.confirm("Delete record?")) return;
        try {
            await api.remove(resource, id);
            load();
        } catch (err) { alert(err.message); }
    }

    async function handleUpdate(id, body) {
        try {
            await api.update(resource, id, body);
            load();
        } catch (err) { alert(err.message); }
    }

    const filtered = items.filter(it => {
        if (q) {
            const s = JSON.stringify(it).toLowerCase();
            if (!s.includes(q.toLowerCase())) return false;
        }
        if (filterField && filterVal) {
            const v = (it[filterField] || "").toString().toLowerCase();
            if (!v.includes(filterVal.toLowerCase())) return false;
        }
        return true;
    });

    return (
        <div>
            <div className="controls">
                <input className="input" placeholder="Search all fields..." value={q} onChange={e => setQ(e.target.value)} />
                <select className="input" value={filterField} onChange={e => setFilterField(e.target.value)}>
                    <option value="">Filter field</option>
                    {fields.map(f => <option key={f} value={f}>{f}</option>)}
                </select>
                <input className="input" placeholder="Filter value" value={filterVal} onChange={e => setFilterVal(e.target.value)} />
                <button className="button" onClick={load}>Refresh</button>
            </div>

            <QuickCreate resource={resource} onCreate={handleCreate} />

            <div className="card">
                <table className="table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            {fields.slice(0, 5).map(f => <th key={f}>{f}</th>)}
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map(it => (
                            <tr key={it.id}>
                                <td style={{ fontSize: 12 }}>{it.id}</td>
                                {fields.slice(0, 5).map(f => <td key={f}>{it[f] || ""}</td>)}
                                <td className="row-actions">
                                    <button className="button" onClick={() => onOpenDetail(resource, it.id)}>View</button>
                                    <button className="button" onClick={() => navigator.clipboard.writeText(JSON.stringify(it))}>Copy</button>
                                    <button className="button" onClick={() => handleDelete(it.id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                        {filtered.length === 0 && <tr><td colSpan={8} className="small">No records</td></tr>}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
