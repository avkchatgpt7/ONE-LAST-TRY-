import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { Atmosphere, ArcReactor as Bat } from "./components/Art";
import Boot, { type HomePanel } from "./components/Boot";
import HUD from "./components/HUD";
import { SectorRail, TaskBoard } from "./components/Board";
import Side, { TIMER_KEY, type VigilApi } from "./components/Side";
import FXCanvas from "./components/FX";
import { MapOverlay, Modal, RecordsOverlay, ToastView, VictoryOverlay, type Toast } from "./components/Overlays";
import { activeSubjects, SUBJECTS, NIGHTS, TASK_INDEX, TRIAGE_XP, VIGIL_BLOCK, VIGIL_XP, recallAssessment, taskId, triageId } from "./data";
import { BADGES, comboXp, derive, loadSave, persist, prerequisite, reducer, unlockedBadges } from "./game/logic";
import { GateReview, InstallGuide, MissionBriefing } from "./components/StudyTools";
import { Icon } from "./components/Icons";
import "./home.css";
import "./study.css";
import { audioInit, setMuted, sfx } from "./game/audio";
import { bigBurst, burst, prefersReducedMotion } from "./game/fx";
import CloudSync from "./components/CloudSync";

type Overlay = { type: HomePanel | "pause" } | { type: "night" | "campaign"; day: number } | { type: "gates"; id: string; x: number; y: number } | null;

export default function App() {
  const [save, dispatch] = useReducer(reducer, undefined, loadSave);
  const d = useMemo(() => derive(save), [save]);
  const [booted, setBooted] = useState(false);
  const [sid, setSid] = useState(SUBJECTS[0].id);
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [combo, setCombo] = useState({ chain: 0, until: 0 });
  const [now, setNow] = useState(Date.now());
  const [shaking, setShaking] = useState(false);
  const [toast, setToast] = useState<Toast | null>(null);
  const toastQueue = useRef<Toast[]>([]);
  const announced = useRef(new Set<string>());
  const vigilRef = useRef<VigilApi | null>(null);
  const prevSecured = useRef<boolean[] | null>(null);
  const prevRank = useRef(d.rankIdx);
  const shakeTimer = useRef(0);
  const toastActive = useRef(false);
  const pausedVigil = useRef(false);
  const pausedCombo = useRef(0);
  const [storageOK, setStorageOK] = useState(true);
  const [boardKey, setBoardKey] = useState(0);
  const [counselOpen, setCounselOpen] = useState(false);

  useEffect(() => { setStorageOK(persist(save)); }, [save]);
  useEffect(() => { setMuted(save.muted); }, [save.muted]);
  useEffect(() => {
    if (!booted || !combo.chain || overlay?.type === "pause") return;
    const id = setInterval(() => { const t = Date.now(); setNow(t); if (t >= combo.until) setCombo({ chain: 0, until: 0 }); }, 500);
    return () => clearInterval(id);
  }, [booted, combo, overlay?.type]);

  const shake = useCallback(() => {
    if (prefersReducedMotion()) return;
    window.clearTimeout(shakeTimer.current);
    setShaking(false);
    requestAnimationFrame(() => setShaking(true));
    shakeTimer.current = window.setTimeout(() => setShaking(false), 450);
  }, []);

  const pushToast = useCallback((t: Toast) => {
    if (toastActive.current) toastQueue.current.push(t);
    else { toastActive.current = true; setToast(t); }
  }, []);
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => { const next = toastQueue.current.shift() ?? null; toastActive.current = !!next; setToast(next); }, 3000);
    return () => clearTimeout(id);
  }, [toast]);

  const daySubjects = activeSubjects(save.day);
  const activeSid = daySubjects.some(s => s.id === sid) ? sid : (daySubjects[0]?.id ?? SUBJECTS[0].id);
  const subject = SUBJECTS.find(s => s.id === activeSid) ?? SUBJECTS[0];
  const applyCloudSave = useCallback((remote: typeof save) => dispatch({ type: "hydrate", save: remote }), []);

  const award = useCallback((id: string, x: number, y: number, grade?: number) => {
    const meta = TASK_INDEX.get(id);
    if (!meta || save.done[id]) return;
    const hue = SUBJECTS.find(s => s.id === meta.sid)!.hue;
    const t = Date.now();
    if (grade !== undefined && grade !== 7) {
      dispatch({ type: "assess", id, mask: grade, at: t, xp: 0 });
      sfx("tap"); pushToast({ kind: "info", name: "RECALL QUEUED", desc: meta.day === NIGHTS ? "Saved to your final revision queue." : `This topic returns in Day ${meta.day + 1}'s recall. No extra quest added.` });
      return;
    }
    const chain = t < combo.until ? combo.chain + 1 : 1;
    const xp = comboXp(meta.task.kind, chain, meta.task.members?.length ?? 1);
    setCombo({ chain, until: t + 90000 });
    setNow(t);
    dispatch(grade === undefined ? { type: "toggle", id, xp, at: t } : { type: "assess", id, mask: grade, xp, at: t });
    sfx("on");
    burst(x, y, hue, 16);
    try { navigator.vibrate?.(12); } catch { /* no haptics */ }
    const sec = d.sector[meta.sid][meta.day - 1];
    if (sec.done + 1 === sec.total) {
      window.setTimeout(() => { sfx("sector"); shake(); burst(x, y, hue, 46, 1.7); try { navigator.vibrate?.(35); } catch { /* no haptics */ } }, 80);
    }
  }, [save.done, combo, d, shake, pushToast]);

  const toggleTask = (i: number, x: number, y: number) => {
    const id = taskId(activeSid, save.day, i);
    if (save.done[id]) { dispatch({ type: "toggle", id, xp: 0, at: Date.now() }); setCombo({ chain: 0, until: 0 }); sfx("off"); return; }
    const reason = prerequisite(save, id);
    if (reason) { pushToast({ kind: "info", name: "BLOCK A FIRST", desc: reason }); return; }
    if (activeSid === "neuro" && TASK_INDEX.get(id)?.task.kind === "theory") { setOverlay({ type: "gates", id, x, y }); return; }
    award(id, x, y);
  };

  const toggleTriage = useCallback((tsid: string, x: number, y: number) => {
    if (recallAssessment(tsid, save.day)) {
      setSid(tsid); setBoardKey(k => k + 1);
      pushToast({ kind: "info", name: "ASSESSMENT-LINKED RECALL", desc: "The scheduled test replaces today's recall. Secure its checkpoint to clear this debrief." });
      requestAnimationFrame(() => document.querySelector('[data-kind="exam"]')?.scrollIntoView({ behavior: "smooth", block: "center" }));
      return;
    }
    const id = triageId(tsid, save.day);
    if (save.done[id]) {
      dispatch({ type: "toggle", id, xp: 0, at: Date.now() });
      sfx("off");
      return;
    }
    dispatch({ type: "toggle", id, xp: TRIAGE_XP, at: Date.now() });
    sfx("on");
    burst(x, y, "#C7D3E4", 12);
  }, [save.day, save.done, pushToast]);

  const onVigil = useCallback((sec: number, completed: boolean) => {
    const before = Math.floor(save.vigil / VIGIL_BLOCK);
    const after = Math.floor((save.vigil + sec) / VIGIL_BLOCK);
    dispatch({ type: "vigil", sec });
    if (after > before) {
      sfx("levelup");
      burst(window.innerWidth - 180, 320, "#46E0A5", 40, 1.5);
      pushToast({ kind: "info", name: `+${(after - before) * VIGIL_XP} XP / VIGIL LOGGED`, desc: "Focus time saved to your local record." });
    } else if (completed) {
      sfx("badge");
    }
  }, [save.vigil, pushToast]);

  // Night secured → celebration + high score
  useEffect(() => {
    const prev = prevSecured.current;
    prevSecured.current = d.secured;
    if (!prev || !booted) return;
    for (let i = 0; i < d.secured.length; i++) {
      if (d.secured[i] && !prev[i]) {
        sfx("night");
        bigBurst(d.campaignDone ? "#46E0A5" : "#2F9DFF");
        shake();
        try { navigator.vibrate?.([20, 50, 30]); } catch { /* no haptics */ }
        dispatch({ type: "record", rec: { day: i + 1, xp: d.nightXp[i], at: Date.now() }, best: d.bestRun });
        setOverlay({ type: d.campaignDone ? "campaign" : "night", day: i + 1 });
        break;
      }
    }
  }, [d, booted, shake]);

  // Commendations
  useEffect(() => {
    if (!booted) return;
    const fresh = unlockedBadges(d, save).filter(id => !save.seen.includes(id) && !announced.current.has(id));
    if (fresh.length === 0) return;
    for (const id of fresh) {
      announced.current.add(id);
      const b = BADGES.find(x => x.id === id)!;
      pushToast({ kind: "badge", name: b.name, desc: b.desc });
    }
    sfx("badge");
    dispatch({ type: "seen", ids: fresh });
  }, [d, save, booted, pushToast]);

  // Rank up
  useEffect(() => {
    if (booted && d.rankIdx > prevRank.current) {
      sfx("levelup");
      pushToast({ kind: "rank", name: d.rankName, desc: "Field promotion. New rank stitched into the suit." });
    }
    prevRank.current = d.rankIdx;
  }, [d.rankIdx, d.rankName, booted, pushToast]);

  const goDay = useCallback((day: number) => {
    dispatch({ type: "day", day });
    sfx("tap");
  }, []);

  const start = useCallback((day?: number, nextSid?: string) => {
    audioInit();
    setMuted(save.muted);
    if (day) dispatch({ type: "day", day });
    if (nextSid) setSid(nextSid);
    setOverlay(null);
    setBooted(true);
    window.scrollTo({ top: 0, behavior: "instant" });
    sfx("sector");
  }, [save.muted]);

  const resetCampaign = useCallback(() => {
    dispatch({ type: "reset" });
    setOverlay(null);
    setCombo({ chain: 0, until: 0 });
    setSid(SUBJECTS[0].id);
    prevSecured.current = Array(NIGHTS).fill(false);
    announced.current.clear(); toastQueue.current = []; toastActive.current = false; setToast(null);
    vigilRef.current?.reset();
    try { localStorage.removeItem(TIMER_KEY); } catch { /* storage unavailable */ }
    setBooted(true);
    prevRank.current = 0;
    sfx("sector");
    window.scrollTo({ top: 0 });
  }, []);

  const mute = useCallback(() => { audioInit(); setMuted(!save.muted); dispatch({ type: "mute" }); }, [save.muted]);
  const goHome = () => { vigilRef.current?.pause(); setBooted(false); setOverlay(null); setCombo({ chain: 0, until: 0 }); window.scrollTo({ top: 0, behavior: "instant" }); };
  const pause = useCallback(() => {
    pausedVigil.current = vigilRef.current?.pause() || false;
    pausedCombo.current = Math.max(0, combo.until - Date.now()); setOverlay({ type: "pause" });
  }, [combo.until]);
  const close = useCallback(() => {
    if (overlay?.type === "pause") {
      if (pausedVigil.current) vigilRef.current?.toggle();
      if (pausedCombo.current) setCombo(c => ({ ...c, until: Date.now() + pausedCombo.current }));
    }
    setOverlay(null);
  }, [overlay?.type]);

  // Keyboard controls
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      if (overlay) { if (e.key === "Escape" || (overlay.type === "pause" && e.key.toLowerCase() === "p")) { e.preventDefault(); close(); } return; }
      const target = e.target as HTMLElement;
      if (target.closest("input,textarea,select,[contenteditable=true]")) return;
      if (e.key.toLowerCase() === "m") { e.preventDefault(); mute(); return; }
      if (!booted) {
        if (e.key === "Enter" && !target.closest("button,a,summary")) { e.preventDefault(); start(); }
        return;
      }
      if (e.key === "Escape" || e.key.toLowerCase() === "p") { e.preventDefault(); pause(); return; }
      if (e.key === "ArrowLeft") { e.preventDefault(); goDay(save.day - 1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); goDay(save.day + 1); }
      else if (e.key >= "1" && e.key <= "8") { const selected = activeSubjects(save.day)[Number(e.key) - 1]; if (selected) { setSid(selected.id); sfx("tap"); } }
      else if (e.key === "f" || e.key === "F") { vigilRef.current?.toggle(); sfx("tap"); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [booted, overlay, save.day, start, goDay, close, pause, mute]);

  return (
    <div className="relative min-h-screen font-body">
      {booted && <Atmosphere />}
      {!booted ? (
        <Boot save={save} d={d} onStart={start} onPanel={type => { setOverlay({ type }); sfx("tap"); }} onMute={mute} />
      ) : (
        <div className={shaking ? "do-shake" : ""}>
          <HUD
            save={save} d={d} now={now} comboChain={combo.chain} comboUntil={combo.until}
            onDay={goDay}
            onMute={mute} onHome={goHome} onPause={pause}
            onMap={() => { setOverlay({ type: "map" }); sfx("tap"); }}
            onRecords={() => { setOverlay({ type: "records" }); sfx("tap"); }}
          />
          <main className="relative z-10 mx-auto max-w-[1500px] px-3 sm:px-5 py-4 grid gap-3 lg:grid-cols-[248px_minmax(0,1fr)_330px] items-start">
            <SectorRail save={save} d={d} activeSid={activeSid} onSelect={(s) => { setSid(s); sfx("tap"); }} />
            <TaskBoard key={`${activeSid}:${save.day}:${boardKey}`} save={save} d={d} subject={subject} dispatch={dispatch} onGrade={id => setOverlay({ type: "gates", id, x: innerWidth / 2, y: innerHeight / 2 })} onToggle={(i, _kind, x, y) => toggleTask(i, x, y)} />
            <Side save={save} d={d} onTriage={toggleTriage} onVigil={onVigil} vigilRef={vigilRef} />
          </main>
          <footer className="relative z-10 pb-10 pt-4 text-center px-4">
            <p className="font-tech text-[9px] tracking-[0.24em] text-dim/70 leading-relaxed">
              ONE LAST TRY / 28 DEC 2026 - 08 FEB 2027 / {storageOK ? "SAVED ON THIS DEVICE" : "STORAGE UNAVAILABLE: SESSION ONLY"}
            </p>
          </footer>
        </div>
      )}

      <FXCanvas />

      {overlay?.type === "map" && (
        <MapOverlay save={save} d={d} onClose={() => setOverlay(null)}
          onPick={(day) => { if (!booted) start(day); else goDay(day); setOverlay(null); window.scrollTo({ top: 0, behavior: "instant" }); }} />
      )}
      {overlay?.type === "records" && (
        <RecordsOverlay save={save} d={d} onClose={() => setOverlay(null)} onReset={resetCampaign} />
      )}
      {overlay?.type === "gates" && <GateReview key={overlay.id} id={overlay.id} save={save} onClose={close} onSave={mask => { award(overlay.id, overlay.x, overlay.y, mask); setOverlay(null); }} />}
      {overlay?.type === "briefing" && <MissionBriefing save={save} onClose={close} onStart={() => start()} />}
      {overlay?.type === "install" && <InstallGuide onClose={close} />}
      {overlay?.type === "pause" && <Modal label="Session paused" onClose={close}><div className="modal-pad pause-content"><Bat className="w-16 text-volt mb-4"/><p className="eyebrow">CAMPAIGN DAY {String(save.day).padStart(2, "0")} / STANDBY</p><h2>Session paused</h2><p className="sheet-intro">Your focus timer and momentum are paused. Your completed objectives stay saved.</p><div className="modal-actions"><button className="primary-control" onClick={close}><Icon name="play" size={14}/>Resume session</button><button className="secondary-control" onClick={goHome}>Command center</button></div></div></Modal>}
      {(overlay?.type === "night" || overlay?.type === "campaign") && (
        <VictoryOverlay
          day={overlay.day} d={d} campaign={overlay.type === "campaign"}
          onClose={() => setOverlay(null)}
          onNext={() => { goDay(overlay.day + 1); setOverlay(null); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          onRecords={() => setOverlay({ type: "records" })}
          onReset={resetCampaign}
        />
      )}
      <div className="fixed bottom-4 right-4 z-[60] flex flex-col items-end gap-2" style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}>
        {counselOpen && <div className="w-[min(330px,calc(100vw-32px))] hud-card border border-amberx/50 bg-[#10141b]/95 p-4 shadow-2xl">
          <p className="font-tech text-[10px] tracking-[0.2em] text-amberx">KRISHNA'S COUNSEL / FIELD GUIDANCE</p>
          <p className="mt-2 text-sm leading-relaxed text-steel">Arjuna, do not fight all forty-three days at once. Face the next duty with a steady mind.</p>
          <ol className="mt-3 space-y-2 text-xs leading-relaxed text-steel/90 list-decimal pl-4">
            <li>Pause and take five slow breaths.</li>
            <li>Choose one main quest. Give it twenty focused minutes.</li>
            <li>Close the book and retrieve what you know. Fix one gap, then continue.</li>
          </ol>
          <p className="mt-3 text-[11px] italic text-amberx">“Bring the wandering mind back, again and again.” — Bhagavad Gita 6 (paraphrased)</p>
        </div>}
        <button onClick={() => setCounselOpen(v => !v)} aria-expanded={counselOpen} className="btn-press flex items-center gap-2 rounded-full border border-amberx/60 bg-[#10141b]/95 px-4 py-3 text-amberx shadow-[0_0_24px_rgba(217,164,65,.2)] hover:bg-amberx/10">
          <span className="text-lg">✦</span><span className="font-tech text-[10px] tracking-[0.14em]">{counselOpen ? "CLOSE COUNSEL" : "KRISHNA'S COUNSEL"}</span>
        </button>
      </div>
      <CloudSync save={save} onRemote={applyCloudSave} />
      <ToastView toast={toast} />
    </div>
  );
}
