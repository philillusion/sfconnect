// src/components/DetailPage.js
import React, { useEffect, useState } from "react";
import { api } from "../api";

const fieldSets = {
  accounts: ["name", "industry", "phone", "website", "billingAddress", "type", "annualRevenue", "accountOwner"],
  contacts: ["firstName", "lastName", "email", "phone", "accountId", "title", "department"],
  leads: ["firstName", "lastName", "email", "phone", "company", "status", "source"],
  deals: ["name", "stage", "amount", "closeDate", "accountId"],
  cases: ["subject", "status", "priority", "contactId", "description"]
};

export default function DetailPage({ resource, id, onClose }) {
  const [record, setRecord] = useState(null);
  const [editing, setEditing] = useState(false);
  const fields = fieldSets[resource] || ["name"];

  useEffect(() => {
    api.get(resource, id).then(setRecord).catch(() => setRecord(null));
  }, [resource, id]);

  async function save() {
    try {
      await api.update(resource, id, record);
      setEditing(false);
      alert("Saved");
    } catch (err) {
      alert(err.message);
    }
  }

  if (!record) return <div className="card">Loading...</div>;

  return (
    <div className="card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3>{resource} • {id}</h3>
        <div>
          <button className="button" onClick={() => onClose && onClose()}>Close</button>
          <button className="button" onClick={() => setEditing(s => !s)} style={{ marginLeft: 8 }}>{editing ? "Cancel" : "Edit"}</button>
        </div>
      </div>

      <div style={{ marginTop: 12 }}>
        <div className="detail">
          {fields.map(f => (
            <div key={f}>
              <label className="label">{f}</label>
              {editing ? (
                f === "description" ? (
                  <textarea className="input" value={record[f] || ""} onChange={e => setRecord({ ...record, [f]: e.target.value })} />
                ) : (
                  <input className="input" value={record[f] || ""} onChange={e => setRecord({ ...record, [f]: e.target.value })} />
                )
              ) : (
                <div className="small">{record[f] || "-"}</div>
              )}
            </div>
          ))}
        </div>

        {editing && (
          <div style={{ marginTop: 12 }}>
            <button className="button" onClick={save}>Save</button>
          </div>
        )}
      </div>
    </div>
  );
}
