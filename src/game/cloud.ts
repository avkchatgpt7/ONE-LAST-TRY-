import type { Save } from "./logic";

export type CloudConfig = { url: string; anonKey: string };
export type CloudSession = { access_token: string; refresh_token: string; expires_at?: number; user?: { id?: string; email?: string } };
const SESSION_KEY = "gotham-cloud-session-v1";
export const getCloudConfig = (): CloudConfig | null => {
  const url = import.meta.env.VITE_SUPABASE_URL?.trim();
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();
  return url && anonKey ? { url: url.replace(/\/$/, ""), anonKey } : null;
};
export const getCloudSession = (): CloudSession | null => {
  try { const raw = localStorage.getItem(SESSION_KEY); return raw ? JSON.parse(raw) as CloudSession : null; } catch { return null; }
};
export const setCloudSession = (s: CloudSession | null) => { if (s) localStorage.setItem(SESSION_KEY, JSON.stringify(s)); else localStorage.removeItem(SESSION_KEY); };
async function request(path: string, init: RequestInit = {}, token?: string) {
  const config = getCloudConfig();
  if (!config) throw new Error("Cloud backup is not configured yet. Add the Supabase project URL and anon key in your hosting provider's environment variables.");
  const response = await fetch(`${config.url}${path}`, { ...init, headers: {
    apikey: config.anonKey, "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(init.headers || {}),
  } });
  const body = await response.text();
  let data: any = null; try { data = body ? JSON.parse(body) : null; } catch { data = body; }
  if (!response.ok) throw new Error(data?.msg || data?.message || data?.error_description || data?.hint || data?.details || data?.error || `Cloud request failed (${response.status})`);
  return data;
}
export async function signIn(email: string, password: string, create = false): Promise<CloudSession> {
  const data = await request(`/auth/v1/${create ? "signup" : "token?grant_type=password"}`, { method: "POST", body: JSON.stringify({ email, password }) });
  if (!data?.access_token) throw new Error(create ? "Account created. Check your email to confirm it, then sign in." : "Sign-in did not return a session. Check your email confirmation.");
  const session = data as CloudSession; setCloudSession(session); return session;
}
export async function signOut() { const s = getCloudSession(); if (s) { try { await request("/auth/v1/logout", { method: "POST" }, s.access_token); } finally { setCloudSession(null); } } }
export async function refreshSession(): Promise<CloudSession | null> {
  const s = getCloudSession(); if (!s) return null;
  if (!s.expires_at || s.expires_at * 1000 > Date.now() + 60_000) return s;
  try { const data = await request("/auth/v1/token?grant_type=refresh_token", { method: "POST", body: JSON.stringify({ refresh_token: s.refresh_token }) }); setCloudSession(data); return data; }
  catch { setCloudSession(null); return null; }
}
export async function pullSave(): Promise<{ save: Save | null; updatedAt: string | null }> {
  const session = await refreshSession(); if (!session) return { save: null, updatedAt: null };
  const rows = await request("/rest/v1/gotham_saves?select=payload,updated_at&limit=1", { method: "GET" }, session.access_token);
  return rows?.[0] ? { save: rows[0].payload as Save, updatedAt: rows[0].updated_at as string } : { save: null, updatedAt: null };
}
export async function pushSave(save: Save) {
  const session = await refreshSession(); if (!session) throw new Error("Sign in again to continue cloud backup.");
  if (!session.user?.id) throw new Error("Your cloud session is missing its account ID. Sign out and sign in again.");
  await request("/rest/v1/gotham_saves?on_conflict=user_id", { method: "POST", headers: { Prefer: "resolution=merge-duplicates,return=minimal" }, body: JSON.stringify({ user_id: session.user.id, payload: save, updated_at: new Date().toISOString() }) }, session.access_token);
}
