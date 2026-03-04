import React from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Events from "./pages/Events.jsx";
import Admin from "./pages/Admin.jsx";
import { clearAuth, getToken } from "./auth";

export default function App() {
  const nav = useNavigate();
  const token = getToken();

  function logout() {
    clearAuth();
    nav("/login");
  }

  return (
    <div style={{ fontFamily: "system-ui", padding: 16, maxWidth: 980, margin: "0 auto" }}>
      <header style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16 }}>
        <h2 style={{ margin: 0 }}>NovaMetrics</h2>
        <nav style={{ display: "flex", gap: 10 }}>
          <Link to="/">Dashboard</Link>
          <Link to="/events">Events</Link>
          <Link to="/admin">Admin</Link>
          {!token ? <Link to="/login">Login</Link> : <button onClick={logout}>Logout</button>}
          {!token && <Link to="/register">Register</Link>}
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/events" element={<Events />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );
}
