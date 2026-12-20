const API_ROOT = import.meta.env.VITE_API_URL || "/api";

async function refreshAccessToken() {
  const refresh = localStorage.getItem("deskflow_refresh");
  if (!refresh) return false;
  const response = await fetch(`${API_ROOT}/auth/refresh/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh }),
  });
  if (!response.ok) return false;
  const payload = await response.json();
  localStorage.setItem("deskflow_access", payload.access);
  return true;
}

export async function apiRequest(path, options = {}, retry = true) {
  const token = localStorage.getItem("deskflow_access");
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_ROOT}${path}`, { ...options, headers });
  if (response.status === 401 && retry && path !== "/auth/refresh/" && await refreshAccessToken()) {
    return apiRequest(path, options, false);
  }
  const contentType = response.headers.get("content-type") || "";
  const payload = contentType.includes("application/json") ? await response.json() : null;
  if (!response.ok) {
    const error = new Error(payload?.detail || payload?.message || "Something went wrong. Please try again.");
    error.data = payload;
    error.status = response.status;
    throw error;
  }
  return payload;
}

export const authApi = {
  login: (data) => apiRequest("/auth/login/", { method: "POST", body: JSON.stringify(data) }),
  register: (data) => apiRequest("/auth/register/", { method: "POST", body: JSON.stringify(data) }),
  me: () => apiRequest("/auth/me/"),
  logout: () => apiRequest("/auth/logout/", { method: "POST" }),
};

export const ticketApi = {
  listMine: () => apiRequest("/tickets/"),
  get: (id) => apiRequest(`/tickets/${id}/`),
  create: (data) => apiRequest("/tickets/", { method: "POST", body: JSON.stringify(data) }),
  update: (id, data) => apiRequest(`/tickets/${id}/`, { method: "PATCH", body: JSON.stringify(data) }),
  remove: (id) => apiRequest(`/tickets/${id}/`, { method: "DELETE" }),
  adminList: (params) => apiRequest(`/admin/tickets/?${new URLSearchParams(params).toString()}`),
  updateStatus: (id, status) => apiRequest(`/admin/tickets/${id}/status/`, { method: "PATCH", body: JSON.stringify({ status }) }),
  stats: () => apiRequest("/admin/tickets/stats/"),
};
