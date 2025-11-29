// src/components/Sidebar.js
import React from "react";

export default function Sidebar({ tabs, active, onChange }) {
    return (
        <div>
            {tabs.map(t => (
                <div key={t}
                    className={`tab ${t === active ? "active" : ""}`}
                    onClick={() => onChange(t)}>
                    {t}
                </div>
            ))}
        </div>
    );
}
