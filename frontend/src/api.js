// src/api.js

const API_BASE = "http://localhost:4000/api";

async function call(path, opts = {}) {
  const url = `${API_BASE}${path}`;
  const headers =
    opts.body && !(opts.body instanceof FormData)
      ? { "Content-Type": "application/json" }
      : {};

  const res = await fetch(url, { headers, ...opts });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    let errMsg = res.statusText;
    try {
      const parsed = JSON.parse(text || "{}");
      if (parsed.error) errMsg = parsed.error;
    } catch (e) {
      // ignore
    }
    throw new Error(errMsg);
  }

  try {
    return await res.json();
  } catch {
    return {};
  }
}

export const api = {
  list: (resource) => call(`/${resource}`),
  get: (resource, id) => call(`/${resource}/${id}`),
  create: (resource, body) =>
    call(`/${resource}`, {
      method: "POST",
      body: JSON.stringify(body),
    }),
  update: (resource, id, body) =>
    call(`/${resource}/${id}`, {
      method: "PUT",
      body: JSON.stringify(body),
    }),
  remove: (resource, id) =>
    call(`/${resource}/${id}`, {
      method: "DELETE",
    }),
  analytics: () => call(`/analytics`),
  importCsv: (resource, file) => {
    const fd = new FormData();
    fd.append("file", file);
    return fetch(`${API_BASE}/import/${resource}`, {
      method: "POST",
      body: fd,
    }).then(async (r) => {
      if (!r.ok) {
        const text = await r.text().catch(() => "Import failed");
        throw new Error(text);
      }
      return r.json();
    });
  },
  getSettings: () => call("/settings"),
  connectSalesforce: (creds) =>
    call("/settings/connect", {
      method: "POST",
      body: JSON.stringify(creds),
    }),
  disconnectSalesforce: () =>
    call("/settings/disconnect", {
      method: "POST",
    }),
};
