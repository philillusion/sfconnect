import React, { useEffect, useState } from "react";
import { api } from "../api";

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    connected: false,
    clientId: "",
    instanceUrl: "",
    isSandbox: false,
  });
  const [form, setForm] = useState({
    clientId: "",
    clientSecret: "",
    isSandbox: false,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSettings();
  }, []);

  async function loadSettings() {
    try {
      const data = await api.getSettings();
      setSettings(data);
      setForm((f) => ({
        ...f,
        clientId: data.clientId || "",
        isSandbox: data.isSandbox || false,
      }));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function handleConnect() {
    if (!form.clientId || !form.clientSecret) {
      return alert("Please enter Client ID and Client Secret");
    }
    try {
      const res = await api.connectSalesforce(form);
      if (res.authUrl) {
        window.location.href = res.authUrl;
      }
    } catch (err) {
      alert("Error: " + err.message);
    }
  }

  async function handleDisconnect() {
    if (
      !window.confirm(
        "Are you sure you want to disconnect? This will remove your Salesforce configuration."
      )
    )
      return;
    try {
      await api.disconnectSalesforce();
      setSettings({
        connected: false,
        clientId: "",
        instanceUrl: "",
        isSandbox: false,
      });
      setForm({ clientId: "", clientSecret: "", isSandbox: false });
      alert("Disconnected successfully");
    } catch (err) {
      alert("Error: " + err.message);
    }
  }

  if (loading) return <div className="card">Loading settings...</div>;

  return (
    <div className="card">
      <h3>Salesforce Integration</h3>
      <div className="small" style={{ marginBottom: 16 }}>
        Connect your Salesforce account to sync data.
      </div>

      {settings.connected ? (
        <div
          style={{
            padding: 16,
            background: "#ecfdf5",
            borderRadius: 8,
            color: "#065f46",
            marginBottom: 16,
          }}
        >
          <strong>✓ Connected</strong>
          <div style={{ fontSize: 12, marginTop: 4 }}>
            Instance: {settings.instanceUrl}
          </div>
        </div>
      ) : (
        <div
          style={{
            padding: 16,
            background: "#fef2f2",
            borderRadius: 8,
            color: "#991b1b",
            marginBottom: 16,
          }}
        >
          <strong>Not Connected</strong>
        </div>
      )}

      <div className="detail" style={{ maxWidth: 500 }}>
        <div className="form-row">
          <label className="label">Environment</label>
          <select
            className="input"
            style={{ width: "100%" }}
            value={form.isSandbox ? "sandbox" : "production"}
            onChange={(e) =>
              setForm({ ...form, isSandbox: e.target.value === "sandbox" })
            }
          >
            <option value="production">Production / Developer Edition</option>
            <option value="sandbox">Sandbox</option>
          </select>
        </div>
        <div className="form-row">
          <label className="label">Client ID (Consumer Key)</label>
          <input
            className="input"
            style={{ width: "100%" }}
            value={form.clientId}
            onChange={(e) => setForm({ ...form, clientId: e.target.value })}
          />
        </div>
        <div className="form-row">
          <label className="label">Client Secret (Consumer Secret)</label>
          <input
            className="input"
            type="password"
            style={{ width: "100%" }}
            value={form.clientSecret}
            onChange={(e) => setForm({ ...form, clientSecret: e.target.value })}
          />
        </div>
        <div style={{ marginTop: 16 }}>
          <button className="button" onClick={handleConnect}>
            {settings.connected ? "Reconnect" : "Connect to Salesforce"}
          </button>
          {settings.connected && (
            <button
              className="button"
              onClick={handleDisconnect}
              style={{ marginLeft: 8, background: "#ef4444" }}
            >
              Disconnect
            </button>
          )}
        </div>
      </div>

      <div style={{ marginTop: 24, fontSize: 12, color: "#64748b" }}>
        <p>
          <strong>Setup Instructions:</strong>
        </p>
        <ol style={{ paddingLeft: 16 }}>
          <li>Go to Salesforce Setup » App Manager » New Connected App.</li>
          <li>Enable OAuth Settings.</li>
          <li>
            Set Callback URL to:{" "}
            <code>http://localhost:4000/api/oauth/callback</code>
          </li>
          <li>Select "Full access" or "Perform requests on your behalf".</li>
          <li>Save and wait 2-10 minutes for changes to propagate.</li>
          <li>Copy Consumer Key and Secret above.</li>
        </ol>
      </div>
    </div>
  );
}
