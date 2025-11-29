// src/App.js
import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import ListPage from "./components/ListPage";
import DetailPage from "./components/DetailPage";
import ImportPage from "./components/ImportPage";
import Analytics from "./components/Analytics";
import Chatbot from "./components/Chatbot";
import SettingsPage from "./components/SettingsPage";

const tabs = [
  "Dashboard",
  "Accounts",
  "Contacts",
  "Deals",
  "Cases",
  "Leads",
  "Analytics",
  "Import",
  "Chatbot",
  "Settings",
];

export default function App() {
  const [tab, setTab] = useState("Dashboard");
  const [detail, setDetail] = useState(null); // { resource, id }

  function openDetail(resource, id) {
    setDetail({ resource, id });
    setTab("Detail");
  }
  function closeDetail() {
    setDetail(null);
    setTab("Dashboard");
  }

  return (
    <div className="app">
      <div className="sidebar">
        <div className="logo">E-Com CRM (Salesforce-style)</div>
        <Sidebar tabs={tabs} active={tab} onChange={setTab} />
      </div>

      <div className="content">
        <div className="header">
          <div>
            <h2>{detail ? `${detail.resource} » ${detail.id}` : tab}</h2>
            <div className="small">
              {detail
                ? "Record details"
                : "Local demo — backend must run at http://localhost:4000"}
            </div>
          </div>
          <div>
            <button
              className="button"
              onClick={() => {
                setTab("Dashboard");
                setDetail(null);
              }}
            >
              Home
            </button>
          </div>
        </div>

        {detail && (
          <DetailPage
            resource={detail.resource}
            id={detail.id}
            onClose={closeDetail}
          />
        )}

        {!detail && tab === "Dashboard" && (
          <div className="grid">
            <div className="card">
              <h3>Welcome</h3>
              <p className="small">
                Use the left sidebar to open Accounts, Contacts, Deals, Cases,
                Leads. Import CSVs from Import tab.
              </p>
            </div>
            <Analytics compact />
          </div>
        )}

        {!detail &&
          ["Accounts", "Contacts", "Deals", "Cases", "Leads"].includes(tab) && (
            <ListPage resource={tab.toLowerCase()} onOpenDetail={openDetail} />
          )}

        {!detail && tab === "Import" && <ImportPage />}

        {!detail && tab === "Analytics" && <Analytics />}

        {!detail && tab === "Chatbot" && <Chatbot />}

        {!detail && tab === "Settings" && <SettingsPage />}
      </div>
    </div>
  );
}
