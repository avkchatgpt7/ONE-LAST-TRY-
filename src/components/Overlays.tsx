import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArcReactor as Bat, Ring } from "./Art";
import { NIGHTS, QUOTES, SUBJECTS, TOTAL_TASKS, campaignClock, dateOf, fmtDate } from "../data";
import { BADGES, unlockedBadges, type Derived, type Save } from "../game/logic";

export interface Toast { name: string; desc: string; kind: "badge" | "rank" | "info" }

export function Modal({ children, onClose, label }: { children: ReactNode; onClose: () => void; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    ref.current?.focus();
    const trap = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const items = [...(ref.current?.querySelectorAll<HTMLElement>("button:not(:disabled),a[href],input,select,textarea,summary") || [])].filter(el => el.getClientRects().length);
      if (!items.length) { e.preventDefault(); return; }
      if (e.shiftKey && (document.activeElement === items[0] || document.activeElement === ref.current)) { e.preventDefault(); items[items.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === items[items.length - 1]) { e.preventDefault(); items[0].focus(); }
    };
    document.addEventListener("keydown", trap);
    return () => { document.removeEventListener("keydown", trap); document.body.style.overflow = overflow; previous?.focus({ preventScroll: true }); };
  }, []);
  return (
    <div ref={ref} tabIndex={-1} className="dialog-backdrop fixed inset-0 z-50 bg-abyss/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6" onClick={onClose} role="dialog" aria-modal="true" aria-label={label}>
      <div className="dialog-sheet w-full max-w-2xl max-h-[86svh] overflow-y-auto rise-in" onClick={e => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}

const CloseBtn = ({ onClose }: { onClose: () => void }) => (
  <button onClick={onClose} aria-label="Close" className="btn-press w-9 h-9 border border-line text-dim hover:text-ice hover:border-volt/50 clip-notch-sm font-display font-bold">✕</button>
);

const LOAD_RANK: Record<string, number> = { light: 0, medium: 1, standard: 1, "medium-heavy": 2, heavy: 3, final: 4 };
const LOAD_DOT = ["#7E90AB", "#2F9DFF", "#FFB648", "#FF5D6C", "#6FD8FF"];

export function MapOverlay({ save, d, onPick, onClose }: { save: Save; d: Derived; onPick: (day: number) => void; onClose: () => void }) {
  const clock = campaignClock();
  return (
    <Modal onClose={onClose} label="Campaign map">
      <div className="p-4 sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-tech text-[10px] tracking-[0.26em] text-dim">OPERATION CALENDAR</p>
            <h2 className="font-display font-bold text-2xl text-steel tracking-wide">FORTY-FIVE DAYS OF KURUKSHETRA</h2>
          </div>
          <CloseBtn onClose={onClose} />
        </div>
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-6 gap-2">
          {Array.from({ length: NIGHTS }, (_, i) => {
            const day = i + 1;
            const secured = d.secured[i];
            const current = save.day === day;
            const tonight = clock.phase === "live" && clock.night === day;
            const load = Math.max(...SUBJECTS.map(s => LOAD_RANK[s.days[i].load.toLowerCase()] ?? 1));
            return (
              <button key={day} onClick={() => onPick(day)} aria-label={`Open campaign day ${day}, ${fmtDate(dateOf(day))}`}
                className={`btn-press clip-notch-sm border p-2.5 text-left transition-colors ${current ? "border-volt bg-volt/15" : secured ? "border-toxin/40 bg-toxin/5 hover:border-toxin" : "border-line bg-panel/60 hover:border-volt/50"}`}>
                <div className="flex items-center justify-between">
                  <span className="font-tech text-[9px] text-dim tracking-widest">N{String(day).padStart(2, "0")}</span>
                  <span className="w-2 h-2 rounded-full" style={{ background: LOAD_DOT[load] }} title="Peak load" />
                </div>
                <div className="mt-1.5 flex flex-col items-start justify-between gap-2">
                  <Ring pct={d.nightPct[i]} size={34} stroke={3} color={secured ? "#46E0A5" : "#2F9DFF"}>
                    {secured ? <Bat className="w-4 text-toxin" /> : <span className="font-tech text-[8px] text-dim">{Math.round(d.nightPct[i] * 100)}</span>}
                  </Ring>
                  <div className="text-right">
                    <p className="font-display font-semibold text-[11px] text-steel leading-tight">{fmtDate(dateOf(day)).replace(/^\w+\s/, "")}</p>
                    {tonight && <p className="font-tech text-[8px] text-toxin tracking-widest">TODAY</p>}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-tech text-[9px] tracking-widest text-dim">
          {["LIGHT", "STEADY", "SURGE", "HEAVY", "FINAL"].map((l, i) => (
            <span key={l} className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full" style={{ background: LOAD_DOT[i] }} />{l}</span>
          ))}
          <span className="ml-auto">ANY CAMPAIGN DAY CAN BE SCOUTED OR CLEARED</span>
        </div>
      </div>
    </Modal>
  );
}

export function RecordsOverlay({ save, d, onClose, onReset }: { save: Save; d: Derived; onClose: () => void; onReset: () => void }) {
  const [armed, setArmed] = useState(false);
  const unlocked = new Set(unlockedBadges(d, save));
  const best = Math.max(d.bestRun, save.records.best);
  const stats = [
    { k: "TOTAL XP", v: d.totalXp.toLocaleString(), c: "text-ice" },
    { k: "RANK", v: d.rankName, c: "text-volt" },
    { k: "BEST STREAK", v: `${best}×`, c: "text-amberx" },
    { k: "OBJECTIVES", v: `${d.doneCount}/${TOTAL_TASKS}`, c: "text-steel" },
    { k: "VIGIL HOURS", v: (save.vigil / 3600).toFixed(1), c: "text-toxin" },
    { k: "CAMPAIGNS", v: String(save.records.campaigns), c: "text-steel" },
  ];
  return (
    <Modal onClose={onClose} label="Records and commendations">
      <div className="p-4 sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-tech text-[10px] tracking-[0.26em] text-dim">GCPD ARCHIVE · LOCAL RECORDS</p>
            <h2 className="font-display font-bold text-2xl text-steel tracking-wide">KURUKSHETRA CAMPAIGN RECORDS</h2>
          </div>
          <CloseBtn onClose={onClose} />
        </div>

        <div className="mt-4 border border-alarm/35 bg-alarm/5 rounded-sm p-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:justify-between">
            <div className="min-w-0">
              <p className="font-display font-semibold text-sm text-steel tracking-wide">RESET STUDY PROGRESS</p>
              <p className="font-tech text-[10px] text-dim leading-relaxed">Clear every completed task and start again. Your saved records are kept.</p>
            </div>
            <button
              type="button"
              onClick={() => { if (armed) onReset(); else setArmed(true); }}
              className={`btn-press clip-notch-sm min-h-11 w-full sm:w-auto shrink-0 font-display font-semibold tracking-[0.12em] text-xs px-4 py-3 border touch-manipulation ${armed ? "border-alarm bg-alarm/20 text-alarm" : "border-alarm/50 text-alarm hover:bg-alarm/10"}`}
              aria-label={armed ? "Confirm reset and clear all task progress" : "Reset all task progress"}
            >
              {armed ? "TAP AGAIN TO CONFIRM RESET" : "RESET ALL TASKS"}
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
          {stats.map(s => (
            <div key={s.k} className="border border-line bg-abyss/40 clip-notch-sm px-3 py-2">
              <p className="font-tech text-[9px] tracking-[0.2em] text-dim">{s.k}</p>
              <p className={`font-display font-bold text-lg leading-tight ${s.c}`}>{s.v}</p>
            </div>
          ))}
        </div>

        <p className="mt-5 font-tech text-[10px] tracking-[0.26em] text-dim">TOP CAMPAIGN DAYS — HIGH SCORES</p>
        <div className="mt-2 border border-line">
          {save.records.nights.length === 0 ? (
            <p className="p-4 text-sm text-dim italic">No secured campaign days yet. Clear all active subject sectors to post a score.</p>
          ) : save.records.nights.map((n, i) => (
            <div key={n.at} className={`flex items-center gap-3 px-3 py-2 ${i > 0 ? "border-t border-line/60" : ""} ${i === 0 ? "bg-amberx/5" : ""}`}>
              <span className={`font-display font-bold w-6 ${i === 0 ? "text-amberx" : "text-dim"}`}>{i + 1}</span>
              <span className="font-display font-semibold text-steel flex-1">{n.legacy ? "ARCHIVE · " : ""}DAY {String(n.day).padStart(2, "0")} <span className="font-tech text-[10px] text-dim ml-2">{fmtDate(n.legacy ? new Date(2026, 10, 25 + n.day) : dateOf(Math.min(n.day, NIGHTS)))}</span></span>
              {i === 0 && <Bat className="w-5 text-amberx" />}
              <span className="font-tech text-ice">{n.xp.toLocaleString()} XP</span>
            </div>
          ))}
        </div>

        <p className="mt-5 font-tech text-[10px] tracking-[0.26em] text-dim">COMMENDATIONS · {unlocked.size}/{BADGES.length}</p>
        <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
          {BADGES.map(b => {
            const on = unlocked.has(b.id);
            return (
              <div key={b.id} className={`flex items-center gap-2.5 border clip-notch-sm px-3 py-2 ${on ? "border-amberx/40 bg-amberx/5" : "border-line/60 bg-abyss/30 opacity-55"}`}>
                <svg viewBox="0 0 24 24" className={`w-6 h-6 shrink-0 ${on ? "text-amberx" : "text-dim"}`} fill="none" stroke="currentColor" strokeWidth="1.8">
                  {on ? <><circle cx="12" cy="9" r="5" /><path d="M9 13.5 7.5 21l4.5-2.5L16.5 21 15 13.5" /></> : <><rect x="6" y="10" width="12" height="9" rx="1.5" /><path d="M9 10V7a3 3 0 0 1 6 0v3" /></>}
                </svg>
                <div className="min-w-0">
                  <p className={`font-display font-bold text-sm tracking-wide ${on ? "text-steel" : "text-dim"}`}>{b.name}</p>
                  <p className="text-[11px] text-dim leading-tight">{b.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-5 border-t border-line pt-4">
          <p className="font-tech text-[9px] text-dim tracking-wider">SAVED LOCALLY ON THIS DEVICE · SURVIVES RELOADS & OFFLINE SESSIONS</p>
        </div>
      </div>
    </Modal>
  );
}

export function VictoryOverlay({ day, d, campaign, onNext, onClose, onRecords, onReset }: {
  day: number; d: Derived; campaign: boolean;
  onNext: () => void; onClose: () => void; onRecords: () => void; onReset: () => void;
}) {
  const q = QUOTES[day % QUOTES.length];
  return (
    <div className="fixed inset-0 z-50 bg-abyss/90 backdrop-blur-md flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={campaign ? "Campaign complete" : "Night secured"}>
      <div className="w-full max-w-lg text-center rise-in">
        <div className="relative inline-block">
          <div className="absolute inset-0 -m-12 rounded-full" style={{ background: `radial-gradient(circle, ${campaign ? "rgba(70,224,165,0.25)" : "rgba(47,157,255,0.25)"}, transparent 65%)` }} />
          <Bat className={`relative w-40 signal-pulse ${campaign ? "text-toxin" : "text-volt"}`} />
        </div>
        <p className="mt-4 font-tech text-[11px] tracking-[0.3em] text-dim">{campaign ? "ALL 45 DAYS · EIGHT SUBJECTS" : `OPERATION DAY ${String(day).padStart(2, "0")}`}</p>
        <h2 className={`font-display font-bold text-4xl sm:text-6xl tracking-[0.1em] glow-text ${campaign ? "text-toxin" : "text-steel"}`}>
          {campaign ? "KURUKSHETRA CONQUERED" : "DAY SECURED"}
        </h2>
        <div className="mt-5 grid grid-cols-3 gap-2 max-w-md mx-auto">
          <div className="border border-line bg-panel/70 clip-notch-sm py-2.5">
            <p className="font-tech text-[9px] text-dim tracking-widest">DAY XP</p>
            <p className="font-display font-bold text-xl text-ice">{d.nightXp[day - 1].toLocaleString()}</p>
          </div>
          <div className="border border-amberx/40 bg-amberx/10 clip-notch-sm py-2.5">
            <p className="font-tech text-[9px] text-dim tracking-widest">STREAK</p>
            <p className="font-display font-bold text-xl text-amberx">{d.runEndingAt[day - 1]}×</p>
          </div>
          <div className="border border-line bg-panel/70 clip-notch-sm py-2.5">
            <p className="font-tech text-[9px] text-dim tracking-widest">TOTAL XP</p>
            <p className="font-display font-bold text-xl text-steel">{d.totalXp.toLocaleString()}</p>
          </div>
        </div>
        <p className="mt-5 font-display font-semibold text-lg text-steel/90 max-w-md mx-auto leading-snug">“{q.q}”</p>
        <p className="mt-1 font-tech text-[10px] tracking-[0.24em] text-volt">— {q.by}</p>
        {campaign && (
          <p className="mt-3 text-sm text-dim max-w-md mx-auto">
            {d.doneCount} objectives secured · best streak {d.bestRun}× · rank {d.rankName}. Campaign complete. Carry your weak list into the next study cycle.
          </p>
        )}
        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
          {campaign ? (
            <>
              <button onClick={onReset} className="btn-press clip-notch bg-toxin text-abyss font-display font-bold tracking-[0.2em] px-8 py-3.5 hover:bg-ice">⟳ NEW CAMPAIGN</button>
              <button onClick={onRecords} className="btn-press clip-notch-sm border border-volt/50 text-ice font-display font-semibold tracking-[0.18em] px-6 py-3.5 hover:bg-volt/10">VIEW RECORDS</button>
            </>
          ) : (
            <>
              {day < NIGHTS && (
                <button onClick={onNext} className="btn-press clip-notch bg-volt text-abyss font-display font-bold tracking-[0.2em] px-8 py-3.5 hover:bg-ice shadow-[0_0_30px_rgba(47,157,255,0.4)]">
                  NEXT DAY ▸
                </button>
              )}
              <button onClick={onClose} className="btn-press clip-notch-sm border border-line text-steel font-display font-semibold tracking-[0.18em] px-6 py-3.5 hover:border-volt/50">STAY & REVIEW</button>
            </>
          )}
        </div>
        <p className="mt-4 font-tech text-[9px] tracking-[0.24em] text-dim/70">ESC TO DISMISS</p>
      </div>
    </div>
  );
}

export function ToastView({ toast }: { toast: Toast | null }) {
  if (!toast) return null;
  const color = toast.kind === "badge" ? "border-amberx/60" : toast.kind === "rank" ? "border-volt/60" : "border-toxin/60";
  const icon = toast.kind === "badge" ? "text-amberx" : toast.kind === "rank" ? "text-volt" : "text-toxin";
  return (
    <div role="status" className="fixed top-16 sm:top-20 left-1/2 -translate-x-1/2 z-[70] toast-in pointer-events-none w-[min(92vw,380px)]">
      <div className={`hud-card clip-notch-sm border ${color} px-4 py-3 flex items-center gap-3`}>
        <Bat className={`w-9 shrink-0 ${icon}`} />
        <div className="min-w-0">
          <p className="font-tech text-[9px] tracking-[0.26em] text-dim">{toast.kind === "badge" ? "COMMENDATION EARNED" : toast.kind === "rank" ? "FIELD PROMOTION" : "LOGGED"}</p>
          <p className={`font-display font-bold tracking-wide leading-tight ${icon}`}>{toast.name}</p>
          <p className="text-[11px] text-steel/80 leading-tight">{toast.desc}</p>
        </div>
      </div>
    </div>
  );
}
