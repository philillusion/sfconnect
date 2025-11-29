// src/components/ImportPage.js
import React, { useState } from "react";
import { api } from "../api";

const resources = ["accounts", "contacts", "deals", "cases", "leads"];

export default function ImportPage() {
    const [resource, setResource] = useState("accounts");
    const [file, setFile] = useState(null);

    function choose(f) {
        setFile(f);
    }

    async function upload() {
        if (!file) return alert("Choose a CSV file");
        try {
            const res = await api.importCsv(resource, file);
            alert(`Import done. Added: ${res.added || res.added?.length || 0}, errors: ${res.errors?.length || 0}`);
            setFile(null);
        } catch (err) {
            alert("Import error: " + err.message);
        }
    }

    return (
        <div>
            <div className="card">
                <h3>CSV Import</h3>
                <div className="small">CSV first row must contain headers matching field names (e.g. name,industry,phone...)</div>
                <div style={{ marginTop: 12 }} className="controls">
                    <select className="input" value={resource} onChange={e => setResource(e.target.value)}>
                        {resources.map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                    <input type="file" accept=".csv" onChange={e => choose(e.target.files[0])} />
                    <button className="button" onClick={upload}>Upload</button>
                </div>
            </div>
        </div>
    );
}
