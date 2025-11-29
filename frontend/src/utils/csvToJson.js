// lightweight CSV to JSON parsing for preview; expects simple CSV with first row headers
export function csvToJson(csvText) {
    const lines = csvText.split(/\r?\n/).filter(l => l.trim() !== "");
    if (lines.length === 0) throw new Error("Empty CSV");
    const headers = lines[0].split(",").map(h => h.trim());
    const rows = lines.slice(1).map(line => {
        const values = line.split(",").map(v => v.trim());
        const obj = {};
        headers.forEach((h, idx) => obj[h] = values[idx] || "");
        return obj;
    });
    return { headers, rows };
}
