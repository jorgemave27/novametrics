import React, { useState } from "react";
import { api } from "../api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const nav = useNavigate();
  const [tenantName, setTenantName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [ok, setOk] = useState("");
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    setOk("");
    setError("");

    try {
      await api.post("/auth/register/", { tenant_name: tenantName, email, password });
      setOk("Registrado. Ahora inicia sesión.");
      setTimeout(() => nav("/login"), 700);
    } catch (err) {
      setError("Error registrando");
    }
  }

  return (
    <div>
      <h3>Register</h3>
      <form onSubmit={submit} style={{ display: "grid", gap: 8, maxWidth: 420 }}>
        <input placeholder="tenant name" value={tenantName} onChange={(e) => setTenantName(e.target.value)} />
        <input placeholder="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input placeholder="password (min 8)" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button>Crear</button>
        {ok && <div style={{ color: "green" }}>{ok}</div>}
        {error && <div style={{ color: "crimson" }}>{error}</div>}
      </form>
    </div>
  );
}
