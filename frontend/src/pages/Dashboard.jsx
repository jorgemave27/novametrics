import React, { useEffect, useState } from "react";
import { api } from "../api";
import { getToken } from "../auth";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      setErr("");
      if (!getToken()) return;

      try {
        const r = await api.get("/dashboard/summary/");
        setData(r.data);
      } catch {
        setErr("No se pudo cargar summary (¿falta X-Tenant-ID o login?)");
      }
    })();
  }, []);

  return (
    <div>
      <h3>Dashboard (Tenant)</h3>
      {!getToken() && <p>Inicia sesión para ver tu dashboard.</p>}
      {err && <p style={{ color: "crimson" }}>{err}</p>}
      {data && (
        <div style={{ display: "grid", gap: 8 }}>
          <div><b>Tenant:</b> {data.tenant_name}</div>
          <div><b>Total events:</b> {data.total_events}</div>
          <div>
            <b>Top types:</b>
            <ul>
              {data.events_by_type.map((x) => (
                <li key={x.event_type}>{x.event_type}: {x.total}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
