"use client";

export type UserRole = "employee" | "hr" | "admin";

export interface AuthUser {
  sub: string;
  email: string;
  displayName: string;
  role: UserRole;
  department: string;
  ageBracket: string;
  maskedCode: string;
  mfaVerified: boolean;
}

export interface AuthSession {
  accessToken: string;
  refreshToken: string;
  expiresIn: string;
  user: AuthUser;
}

export class ApiError extends Error {
  public readonly status: number;
  public readonly code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

const SESSION_KEY = "project_retire_auth_session_v1";
export const SYNC_EVENT = "project-retire:state-sync";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
  "http://localhost:4000/api/v1";

export function getStoredSession(): AuthSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AuthSession;
    if (!parsed?.accessToken || !parsed?.user?.email) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function setStoredSession(session: AuthSession): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    sessionStorage.setItem("project_retire_demo_user", session.user.email);
    sessionStorage.setItem("project_retire_demo_role", session.user.role);
  } catch {
    // Ignore restricted storage errors
  }
}

export function clearStoredSession(): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem("project_retire_demo_user");
    sessionStorage.removeItem("project_retire_demo_role");
  } catch {
    // Ignore restricted storage errors
  }
}

export function notifyPortalSync(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(SYNC_EVENT));
  }
}

let inflightRefresh: Promise<AuthSession | null> | null = null;

async function refreshAccessToken(): Promise<AuthSession | null> {
  if (inflightRefresh) return inflightRefresh;

  inflightRefresh = (async () => {
    const current = getStoredSession();
    if (!current?.refreshToken) return null;

    try {
      const res = await fetch(`${API_BASE_URL}/auth/refresh`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken: current.refreshToken }),
      });

      if (!res.ok) {
        clearStoredSession();
        return null;
      }

      const nextSession = (await res.json()) as AuthSession;
      setStoredSession(nextSession);
      return nextSession;
    } catch {
      return null;
    } finally {
      inflightRefresh = null;
    }
  })();

  return inflightRefresh;
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit & { skipAuth?: boolean } = {}
): Promise<T> {
  const { skipAuth = false, headers, ...rest } = options;
  const session = skipAuth ? null : getStoredSession();

  const buildHeaders = (token?: string): HeadersInit => ({
    ...(rest.body !== undefined ? { "Content-Type": "application/json" } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(headers ?? {}),
  });

  const url = `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
  let res = await fetch(url, {
    ...rest,
    headers: buildHeaders(session?.accessToken),
  });

  if (res.status === 401 && !skipAuth && session?.refreshToken) {
    const refreshed = await refreshAccessToken();
    if (refreshed?.accessToken) {
      res = await fetch(url, {
        ...rest,
        headers: buildHeaders(refreshed.accessToken),
      });
    }
  }

  if (!res.ok) {
    let code = "REQUEST_FAILED";
    let message = `Request failed (${res.status})`;
    try {
      const errBody = (await res.json()) as {
        error?: { code?: string; message?: string };
      };
      if (errBody?.error?.code) code = errBody.error.code;
      if (errBody?.error?.message) message = errBody.error.message;
    } catch {
      // Fallback to generic status text
    }
    throw new ApiError(res.status, code, message);
  }

  const contentType = res.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    return (await res.json()) as T;
  }
  return (await res.text()) as unknown as T;
}

export async function apiLogin(input: {
  email: string;
  password: string;
  role: UserRole;
}): Promise<AuthSession> {
  const session = await apiFetch<AuthSession>("/auth/login", {
    method: "POST",
    body: JSON.stringify(input),
    skipAuth: true,
  });
  setStoredSession(session);
  return session;
}

export async function apiLogout(): Promise<void> {
  const session = getStoredSession();
  clearStoredSession();
  if (!session) return;
  try {
    await fetch(`${API_BASE_URL}/auth/logout`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.accessToken}`,
      },
      body: JSON.stringify({ refreshToken: session.refreshToken }),
    });
  } catch {
    // Local session is already cleared even if backend is offline
  }
}

export async function downloadAuthenticatedFile(
  path: string,
  filename: string
): Promise<boolean> {
  const session = getStoredSession();
  if (!session?.accessToken) return false;

  const url = `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
  let res = await fetch(url, {
    headers: { Authorization: `Bearer ${session.accessToken}` },
  });

  if (res.status === 401 && session.refreshToken) {
    const refreshed = await refreshAccessToken();
    if (refreshed?.accessToken) {
      res = await fetch(url, {
        headers: { Authorization: `Bearer ${refreshed.accessToken}` },
      });
    }
  }

  if (!res.ok) return false;
  const blob = await res.blob();
  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = blobUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(blobUrl);
  return true;
}
