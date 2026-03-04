const TOKEN_KEY = "nm_token";
const TENANT_KEY = "nm_tenant_id";
const ROLE_KEY = "nm_role";

export function setAuth({ token, tenant_id, role }) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  if (tenant_id) localStorage.setItem(TENANT_KEY, tenant_id);
  if (role) localStorage.setItem(ROLE_KEY, role);
}

export function clearAuth() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(TENANT_KEY);
  localStorage.removeItem(ROLE_KEY);
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function getTenantId() {
  return localStorage.getItem(TENANT_KEY);
}

export function getRole() {
  return localStorage.getItem(ROLE_KEY);
}
