import React, { useEffect, useState } from "react";
import { api } from "../api";
import { getToken, getTenantId } from "../auth";

export default function Events() {
  const [items, setItems] = useState([]);
  const [count, setCount] = useState(0);
  const [page, setPage] = useState(1);
  const [eventType, setEventType] = useState("");
  const [q, setQ] = useState("");
  const [err, setErr] = useState("");

  async function load(p = 1) {
    setErr("");
    try {
      const r = await api.get("/events/", { params: { page: p, event_type: eventType || undefined, q: q || undefined } });
      setItems(r.data.results);
      setCount(r.data.count);
      setPage(p);
    } catch {
      setErr("No se pudo cargar eventos (¿falta X-Tenant-ID o login?)");
    }
  }

  async function createDummy() {
    setErr("");
    try {
      await api.post("/events/create/", { event_type: "user_login", data: { ip: "127.0.0.1" } });
      await load(page);
    } catch {
      setErr("No se pudo crear evento");
    }
  }

  function exportCSV() {
    window.open("http://localhost:8000/api/events/export/", "_blank");
  }

  useEffect(() => { if (getToken()) load(1); }, []);

  return (
    <div>
      <h3>Events</h3>
      {!getToken() ? (
        <p>Inicia sesión para ver eventos.</p>
      ) : (
        <>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
            <input placeholder="event_type" value={eventType} onChange={(e) => setEventType(e.target.value)} />
            <input placeholder="search q" value={q} onChange={(e) => setQ(e.target.value)} />
            <button onClick={() => load(1)}>Buscar</button>
            <button onClick={createDummy}>Crear evento dummy</button>
            <button onClick={exportCSV}>Export CSV</button>
          </div>

          <p style={{ opacity: 0.8 }}>TenantID actual: <b>{getTenantId() || "NO SET"}</b></p>

          {err && <p style={{ color: "crimson" }}>{err}</p>}

          <p>Total: {count}</p>

          <table border="1" cellPadding="6" style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th>created_at</th>
                <th>event_type</th>
                <th>user</th>
                <th>data</th>
              </tr>
            </thead>
            <tbody>
              {items.map((e) => (
                <tr key={e.event_id}>
                  <td>{e.created_at}</td>
                  <td>{e.event_type}</td>
                  <td>{e.user_email || "-"}</td>
                  <td><pre style={{ margin: 0, whiteSpace: "pre-wrap" }}>{JSON.stringify(e.data, null, 2)}</pre></td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
            <button disabled={page <= 1} onClick={() => load(page - 1)}>Prev</button>
            <button disabled={(page * 20) >= count} onClick={() => load(page + 1)}>Next</button>
          </div>
        </>
      )}
    </div>
  );
}
