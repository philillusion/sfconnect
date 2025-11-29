// src/components/Analytics.js
import React, { useEffect, useState } from "react";
import { api } from "../api";

export default function Analytics({ compact }) {
    const [data, setData] = useState(null);

    useEffect(() => {
        api.analytics().then(setData).catch(() => setData(null));
    }, []);

    if (!data) return <div className="card">Loading analytics...</div>;

    if (compact) return (
        <div className="card">
            <div><strong>Accounts</strong> {data.totalAccounts}</div>
            <div><strong>Contacts</strong> {data.totalContacts}</div>
            <div><strong>Deals</strong> {data.totalDeals}</div>
        </div>
    );

    return (
        <div className="card">
            <h3>Analytics</h3>
            <div className="small">Totals</div>
            <div style={{ marginTop: 12 }}>
                <div><strong>Accounts:</strong> {data.totalAccounts}</div>
                <div><strong>Contacts:</strong> {data.totalContacts}</div>
                <div><strong>Deals:</strong> {data.totalDeals}</div>
            </div>

            <div style={{ marginTop: 12 }}>
                <h4>Top deal (by amount)</h4>
                {data.topDeal ? (
                    <div>
                        <div>{data.topDeal.name} — ${data.topDeal.amount}</div>
                        <div className="small">Account: {data.topDeal.accountId || "—"} • Stage: {data.topDeal.stage}</div>
                    </div>
                ) : <div>No deals</div>}
            </div>
        </div>
    );
}
