import React, { useEffect, useState } from "react";
import { api } from "../api";
import { getRole, getToken } from "../auth";

export default function Admin() {
  const [ranking, setRanking] = useState([]);
  const [comparison, setComparison] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      setErr("");
      if (!getToken()) return;
      if (getRole() !== "admin") return;

      try {
        const r1 = await api.get("/dashboard/admin/ranking/");
        setRanking(r1.data.ranking);

        const r2 = await api.get("/dashboard/admin/comparison/");
        setComparison(r2.data);
      } catch {
        setErr("No se pudo cargar admin endpoints (¿usuario no es admin?)");
      }
    })();
  }, []);

  if (!getToken()) return <p>Inicia sesión.</p>;
  if (getRole() !== "admin") return <p>Solo admin.</p>;

  return (
    <div>
      <h3>Admin (Cross-tenant)</h3>
      {err && <p style={{ color: "crimson" }}>{err}</p>}

      <h4>Ranking tenants por eventos</h4>
      <ul>
        {ranking.map((t) => (
          <li key={t.tenant_id}>
            {t.name} — {t.total_events} events
          </li>
        ))}
      </ul>

      <h4>Eventos globales por tipo</h4>
      {comparison && (
        <>
          <p>Total events global: {comparison.total_events}</p>
          <ul>
            {comparison.events_by_type_global.map((x) => (
              <li key={x.event_type}>{x.event_type}: {x.total}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
