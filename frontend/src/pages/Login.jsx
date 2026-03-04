import React, { useState } from "react";
import { api } from "../api";
import { setAuth } from "../auth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [tenantId, setTenantId] = useState("");
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    setError("");

    try {
      const r = await api.post("/auth/login/", { email, password });
      const token = r.data.access;

      // Guardamos token temporalmente para llamar /me/
      setAuth({ token });

      // tenant_id opcional manual (si quieres forzarlo)
      if (tenantId) localStorage.setItem("nm_tenant_id", tenantId);

      const me = await api.get("/auth/me/");
      setAuth({ token, tenant_id: me.data.tenant_id, role: me.data.role });

      nav("/");
    } catch (err) {
      setError(err?.response?.data?.detail || "Error de login");
    }
  }

  return (
    <div>
      <h3>Login</h3>
      <form onSubmit={submit} style={{ display: "grid", gap: 8, maxWidth: 420 }}>
        <input placeholder="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input placeholder="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <input placeholder="tenant id (opcional)" value={tenantId} onChange={(e) => setTenantId(e.target.value)} />
        <button>Entrar</button>
        {error && <div style={{ color: "crimson" }}>{error}</div>}
      </form>
    </div>
  );
}
