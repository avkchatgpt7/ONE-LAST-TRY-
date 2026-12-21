import { useCallback, useEffect, useRef, useState } from "react";
import type { Save } from "../game/logic";
import { getCloudConfig, getCloudSession, pullSave, pushSave, setCloudSession, signIn, signOut } from "../game/cloud";
import { Icon } from "./Icons";

type Props = { save: Save; onRemote: (save: Save) => void };
function mergeSaves(local: Save, remote: Save): Save {
  // Never apply old positional checkmarks to the new atomic task catalogue.
  // Preserve account history while the new plan's completion state stays authoritative.
  if (local.v !== remote.v) {
    const nights = new Map<string, Save["records"]["nights"][number]>();
    for (const n of [...(remote.records?.nights || []), ...(local.records?.nights || [])]) {
      const key = `${n.run || 0}:${n.day}:${n.legacy ? 1 : 0}`; const old = nights.get(key);
      if (!old || n.xp > old.xp) nights.set(key, n);
    }
    const notes = new Map((remote.notes || []).map(n => [n.id, n]));
    for (const n of local.notes || []) if (!notes.has(n.id)) notes.set(n.id, n);
    return { ...local, notes: [...notes.values()], seen: [...new Set([...(local.seen || []), ...(remote.seen || [])])], vigil: Math.max(local.vigil || 0, remote.vigil || 0), records: { best: Math.max(local.records?.best || 0, remote.records?.best || 0), campaigns: Math.max(local.records?.campaigns || 1, remote.records?.campaigns || 1), nights: [...nights.values()].sort((a,b) => b.xp-a.xp).slice(0,7) } };
  }
  const localRun = local.records?.campaigns || 1; const remoteRun = remote.records?.campaigns || 1;
  if (localRun !== remoteRun) return localRun > remoteRun ? local : remote;
  const done = { ...remote.done };
  for (const [id, value] of Object.entries(local.done)) if (!done[id] || value.at > done[id].at) done[id] = value;
  const notes = new Map((remote.notes || []).map(n => [n.id, n]));
  for (const n of local.notes || []) if (!notes.has(n.id)) notes.set(n.id, n);
  const nights = new Map<string, Save["records"]["nights"][number]>();
  for (const n of [...(remote.records?.nights || []), ...(local.records?.nights || [])]) {
    const key = `${n.run || 0}:${n.day}:${n.legacy ? 1 : 0}`; const old = nights.get(key);
    if (!old || n.xp > old.xp) nights.set(key, n);
  }
  return { ...remote, ...local, done, notes: [...notes.values()], gates: { ...(remote.gates || {}), ...(local.gates || {}) }, seen: [...new Set([...(remote.seen || []), ...(local.seen || [])])], day: Math.max(local.day || 1, remote.day || 1), vigil: Math.max(local.vigil || 0, remote.vigil || 0), muted: local.muted, records: { best: Math.max(local.records?.best || 0, remote.records?.best || 0), campaigns: Math.max(local.records?.campaigns || 1, remote.records?.campaigns || 1), nights: [...nights.values()].sort((a,b) => b.xp-a.xp).slice(0,7) } };
}
export default function CloudSync({ save, onRemote }: Props) {
  const [open, setOpen] = useState(false); const [session, setSession] = useState(getCloudSession());
  const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false); const [message, setMessage] = useState(""); const [status, setStatus] = useState<"off"|"syncing"|"synced"|"error">("off");
  const lastFingerprint = useRef(""); const syncing = useRef(false); const cloudReady = useRef(false); const latestSave = useRef(save); latestSave.current = save;
  const configured = !!getCloudConfig();
  const syncNow = useCallback(async (initial = false) => {
    if (!getCloudSession() || syncing.current) return;
    syncing.current = true; setStatus("syncing");
    try {
      const remote = await pullSave();
      const merged = remote.save ? mergeSaves(latestSave.current, remote.save) : latestSave.current;
      const fingerprint = JSON.stringify(merged);
      if (fingerprint !== JSON.stringify(latestSave.current)) onRemote(merged);
      if (!remote.save || fingerprint !== JSON.stringify(remote.save)) await pushSave(merged);
      lastFingerprint.current = fingerprint; cloudReady.current = true; setStatus("synced"); setMessage(initial ? "Cloud synchronisation connected. Progress merged safely." : "All devices are up to date.");
    } catch (e) { setStatus("error"); setMessage(e instanceof Error ? e.message : "Cloud sync failed."); }
    finally { syncing.current = false; }
  }, [onRemote]);
  useEffect(() => { if (!session) return; void syncNow(true); const id = window.setInterval(() => void syncNow(), 12000); return () => window.clearInterval(id); }, [session?.access_token, syncNow]);
  useEffect(() => {
    if (!session || syncing.current || !cloudReady.current) return;
    const id = window.setTimeout(async () => {
      try { const fingerprint = JSON.stringify(save); if (fingerprint !== lastFingerprint.current) { await pushSave(save); lastFingerprint.current = fingerprint; setStatus("synced"); setMessage("Progress backed up to the cloud."); } }
      catch (e) { setStatus("error"); setMessage(e instanceof Error ? e.message : "Backup failed."); }
    }, 1000);
    return () => window.clearTimeout(id);
  }, [save, session?.access_token]);
  const authenticate = async (create: boolean) => { setBusy(true); setMessage(""); try { const s = await signIn(email.trim(), password, create); setSession(s); setMessage(create ? "Account created and signed in." : "Signed in. Syncing your campaign…"); } catch (e) { setMessage(e instanceof Error ? e.message : "Could not sign in."); } finally { setBusy(false); } };
  const disconnect = async () => { setBusy(true); try { await signOut(); setCloudSession(null); setSession(null); cloudReady.current = false; setStatus("off"); setMessage("Signed out. This device still keeps its local progress."); } catch (e) { setMessage(e instanceof Error ? e.message : "Sign out failed."); } finally { setBusy(false); } };
  return <>
    <button className="cloud-trigger" onClick={() => setOpen(true)}><Icon name="cloud" size={14}/>{!configured ? "CLOUD SETUP" : session ? status === "synced" ? "CLOUD SYNCED" : status === "error" ? "SYNC ISSUE" : "CLOUD CONNECTED" : "ENABLE CLOUD BACKUP"}</button>
    {open && <div className="cloud-backdrop" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) setOpen(false); }}><section className="cloud-panel" role="dialog" aria-modal="true" aria-labelledby="cloud-title">
      <button className="cloud-close" onClick={() => setOpen(false)} aria-label="Close"><Icon name="close" size={18}/></button>
      <p className="cloud-eyebrow"><Icon name="shield" size={13}/> STARK INDUSTRIES / SECURE CLOUD</p><h2 id="cloud-title">Cloud synchronisation</h2>
      {!configured ? <><p>One setup step remains: connect a Supabase project to this Cloudflare Pages site. Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> as Cloudflare Pages environment variables, then redeploy.</p><p className="cloud-hint">The project ZIP includes the database setup instructions. Until configured, this device continues saving locally.</p></> : session ? <><p className="cloud-account">SIGNED IN AS <strong>{session.user?.email || "YOUR ACCOUNT"}</strong></p><p className="cloud-state">{status === "syncing" ? "Synchronising campaign data…" : status === "synced" ? "Your progress is backed up." : status === "error" ? "Sync needs attention." : "Cloud synchronisation is enabled."}</p><div className="cloud-actions"><button disabled={busy} onClick={() => void syncNow()}><Icon name="refresh" size={14}/> Sync now</button><button disabled={busy} onClick={() => void disconnect()}>Sign out</button></div></> : <><p>Sign in with the same account on your iPhone, iPad and MacBook. Your quests, notes, streaks and campaign records will follow you.</p><label>Email<input type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com"/></label><label>Password<input type="password" autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 8 characters"/></label><div className="cloud-actions"><button disabled={busy || !email.includes("@") || password.length < 8} onClick={() => void authenticate(false)}>{busy ? "PLEASE WAIT…" : "SIGN IN"}</button><button disabled={busy || !email.includes("@") || password.length < 8} onClick={() => void authenticate(true)}>CREATE ACCOUNT</button></div></>}
      {message && <p className={`cloud-message ${status === "error" ? "is-error" : ""}`}>{message}</p>}
      <p className="cloud-hint">Private to your account. Local saving remains enabled as a backup. Avoid using different accounts on different devices.</p>
    </section></div>}
  </>;
}
