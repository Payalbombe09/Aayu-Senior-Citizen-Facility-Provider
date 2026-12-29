// Aayu API service — single place for all backend calls.
// Backend: Spring Boot at VITE_API_BASE_URL (see .env), default http://localhost:8080.
// Connected: the 9 auth/user APIs that exist in the backend.
// Appointment, medicine, SOS, nursing, notification and admin APIs are not
// built in the backend yet, so those pages still use sample data.

const BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

const ACCESS_KEY = "aayu-token";
const REFRESH_KEY = "aayu-refresh-token";
const USER_KEY = "aayu-user";

export function saveAuth(res) {
  if (res?.accessToken) localStorage.setItem(ACCESS_KEY, res.accessToken);
  if (res?.refreshToken) localStorage.setItem(REFRESH_KEY, res.refreshToken);
  if (res?.user) localStorage.setItem(USER_KEY, JSON.stringify(res.user));
}

export function clearAuth() {
  localStorage.removeItem(ACCESS_KEY);
  localStorage.removeItem(REFRESH_KEY);
  localStorage.removeItem(USER_KEY);
}

export function savedUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY) || "null");
  } catch {
    return null;
  }
}

export function hasToken() {
  return Boolean(localStorage.getItem(ACCESS_KEY));
}

function authHeader() {
  const token = localStorage.getItem(ACCESS_KEY);
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function rawRequest(path, options = {}) {
  let res;
  try {
    res = await fetch(`${BASE}${path}`, {
      headers: {
        "Content-Type": "application/json",
        ...(options.auth === false ? {} : authHeader()),
        ...(options.headers || {}),
      },
      method: options.method || "GET",
      body: options.body,
    });
  } catch {
    throw new Error(
      "Cannot reach the backend. Please check that Spring Boot is running on port 8080.",
    );
  }
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    const fieldErrors = err.errors ? Object.values(err.errors).join(" ") : "";
    const error = new Error(
      fieldErrors ||
        err.detail ||
        err.message ||
        `Request failed: ${res.status}`,
    );
    error.status = res.status;
    throw error;
  }
  return res.status === 204 ? null : res.json();
}

let refreshing = null;

async function refreshTokens() {
  const refreshToken = localStorage.getItem(REFRESH_KEY);
  if (!refreshToken) throw new Error("Session expired. Please login again.");
  if (!refreshing) {
    refreshing = rawRequest("/api/v1/auth/refresh", {
      method: "POST",
      auth: false,
      body: JSON.stringify({ refreshToken }),
    })
      .then((res) => {
        saveAuth(res);
        return res;
      })
      .finally(() => {
        refreshing = null;
      });
  }
  return refreshing;
}

async function request(path, options = {}) {
  try {
    return await rawRequest(path, options);
  } catch (error) {
    // Access token lasts 15 minutes. On 401, refresh once and retry.
    if (error.status !== 401 || options.auth === false || options.retried) {
      throw error;
    }
    try {
      await refreshTokens();
    } catch {
      clearAuth();
      throw new Error("Session expired. Please login again.");
    }
    return request(path, { ...options, retried: true });
  }
}

const post = (path, data) =>
  request(path, { method: "POST", auth: false, body: JSON.stringify(data) });

export const api = {
  // Registration — POST /api/v1/auth/register/{senior|family|doctor}
  registerSenior: (data) => post("/api/v1/auth/register/senior", data),
  registerFamily: (data) => post("/api/v1/auth/register/family", data),
  registerDoctor: (data) => post("/api/v1/auth/register/doctor", data),

  // Login / session
  login: (data) => post("/api/v1/auth/login", data),
  refresh: () => refreshTokens(),
  logout: async () => {
    const refreshToken = localStorage.getItem(REFRESH_KEY);
    try {
      if (refreshToken) {
        await rawRequest("/api/v1/auth/logout", {
          method: "POST",
          auth: false,
          body: JSON.stringify({ refreshToken }),
        });
      }
    } finally {
      clearAuth();
    }
  },

  // Current user
  me: () => request("/api/v1/me"),
  updateLanguage: (language) =>
    request("/api/v1/me/language", {
      method: "PATCH",
      body: JSON.stringify({ language }),
    }),
  changePassword: (data) =>
    request("/api/v1/me/password", {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  // Family connection
  generateConnectionCode: () =>
    request("/api/v1/senior/connection-code", { method: "POST" }),
  seniorFamilyRequests: () => request("/api/v1/senior/family-requests"),
  approveFamilyRequest: (id) =>
    request(`/api/v1/senior/family-requests/${id}/approve`, { method: "POST" }),
  rejectFamilyRequest: (id) =>
    request(`/api/v1/senior/family-requests/${id}/reject`, { method: "POST" }),
  updateFamilyPermissions: (id, data) =>
    request(`/api/v1/senior/family-requests/${id}/permissions`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
  connectSenior: (data) =>
    request("/api/v1/family/connect", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  familySeniors: () => request("/api/v1/family/seniors"),
};
