import axios from "axios";
import { getToken, getTenantId } from "./auth";

export const api = axios.create({
  baseURL: "http://localhost:8000/api"
});

api.interceptors.request.use((config) => {
  const token = getToken();
  const tenantId = getTenantId();

  if (token) config.headers.Authorization = `Bearer ${token}`;
  if (tenantId) config.headers["X-Tenant-ID"] = tenantId;

  return config;
});
