import { useEffect, useRef, useState, type MutableRefObject } from "react";
import { Bat, CheckIcon, Chevron, Ring } from "./Art";
import { NIGHT_BONUS, QUOTES, SUBJECTS, TRIAGE, STREAK_STEP, recallAssessment } from "../data";
import type { Derived, Save } from "../game/logic";

function NightCard({ save, d }: { save: Save; d: Derived }) {
  const day = save.day;
  const pct = d.nightPct[day - 1];
  const secured = d.secured[day - 1];
  return (
    <div className="hud-card clip-notch p-4">
      <p className="font-tech text-[10px] tracking-[0.26em] text-dim">NIGHT STATUS</p>
      <div className="mt-3 flex items-center gap-4">
        <Ring pct={pct} size={84} stroke={6} color={secured ? "#46E0A5" : "#2F9DFF"}>
          <span className="font-display font-bold text-xl text-steel">{Math.round(pct * 100)}<span className="text-xs text-dim">%</span></span>
        </Ring>
        <div className="flex-1 font-tech text-[11px] space-y-1.5">
          <p className="flex justify-between text-dim"><span>OBJECTIVES</span><span className="text-steel">{d.nightTasksDone[day - 1]}/{d.nightTasksTotal[day - 1]}</span></p>
          <p className="flex justify-between text-dim"><span>TRIAGE</span><span className="text-steel">{d.triageCount[day - 1]}/5</span></p>
          <p className="flex justify-between text-dim"><span>NIGHT XP</span><span className="text-ice">{d.nightXp[day - 1].toLocaleString()}</span></p>
          <p className={`font-display font-bold tracking-[0.18em] text-sm ${secured ? "text-toxin" : "text-volt"}`}>
            {secured ? "■ SECURED" : pct > 0 ? "■ IN PROGRESS" : "■ AWAITING ORDERS"}
          </p>
        </div>
      </div>
      <div className="mt-3 flex gap-1">
        {SUBJECTS.map(s => {
          const sec = d.sector[s.id][day - 1];
          return (
            <div key={s.id} className="h-1.5 flex-1 bg-abyss/80" title={`${s.name} ${sec.done}/${sec.total}`}>
              <div className="h-full" style={{ width: `${sec.total ? (sec.done / sec.total) * 100 : 0}%`, background: s.hue, transition: "width 0.4s", boxShadow: sec.secured ? `0 0 8px ${s.hue}` : "none" }} />
            </div>
          );
        })}
        <div className="h-1.5 flex-1 bg-abyss/80" title="Triage">
          <div className="h-full bg-steel" style={{ width: `${(d.triageCount[day - 1] / 5) * 100}%`, transition: "width 0.4s" }} />
        </div>
      </div>
      <p className="mt-2 font-tech text-[9px] tracking-[0.14em] text-dim/80">
        FULL SWEEP PAYS +{NIGHT_BONUS} XP + {STREAK_STEP}×STREAK · SECTORS +250 EACH
      </p>
    </div>
  );
}

function TriageCard({ save, d, onToggle }: {
  save: Save; d: Derived; onToggle: (sid: string, x: number, y: number) => void;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const day = save.day;
  const all = d.triageCount[day - 1] === TRIAGE.length;
  return (
    <div className="hud-card clip-notch p-4">
      <div className="flex items-center justify-between">
        <p className="font-tech text-[10px] tracking-[0.26em] text-dim">NIGHT TRIAGE · ALL SECTORS</p>
        <span className={`font-tech text-[10px] ${all ? "text-toxin" : "text-dim"}`}>{d.triageCount[day - 1]}/5</span>
      </div>
      <p className="mt-1 text-[11px] text-dim italic">The debrief is mandatory. It counts toward securing the night.</p>
      <div className="mt-2.5 space-y-1.5">
        {TRIAGE.map((t, i) => {
          const done = d.triageDone[day - 1][i];
          const plan = SUBJECTS.find(s => s.id === t.sid)!.days[day - 1];
          const linked = recallAssessment(t.sid, day);
          return (
            <div key={t.sid} className={`border clip-notch-sm ${done ? "border-toxin/30 bg-toxin/5" : "border-line bg-abyss/40"}`}>
              <div className="flex items-center gap-2 p-1.5">
                <button
                  onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); onToggle(t.sid, r.left + r.width / 2, r.top + r.height / 2); }}
                  aria-pressed={done} aria-label={`Triage: ${t.title}`}
                  className={`btn-press shrink-0 w-9 h-9 flex items-center justify-center border-2 clip-notch-sm ${done ? "border-toxin bg-toxin/20 text-toxin" : "border-dim/40 text-dim hover:border-toxin hover:text-toxin"}`}
                >
                  {done ? <CheckIcon className="w-4 h-4 stamp-in" /> : <span className="font-tech text-[10px]">R{i + 1}</span>}
                </button>
                <button onClick={() => setOpen(open === i ? null : i)} className="flex-1 min-w-0 text-left flex items-center gap-1.5" aria-expanded={open === i}>
                  <span className={`font-display font-semibold text-[13px] leading-tight tracking-wide flex-1 ${done ? "text-dim line-through decoration-toxin/40" : "text-steel"}`}>{linked ? `${t.title.split(" · ")[0]} / assessment recall` : t.title}</span>
                  <Chevron className={`w-3.5 h-3.5 text-dim shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`} />
                </button>
              </div>
              <div className={`task-guide ${open === i ? "open" : ""}`}>
                <div><div className="mx-2 mb-2 px-2.5 py-2 border-l-2 border-steel/40 bg-panel2/40 text-xs text-steel/80 leading-relaxed"><p className="text-ice mb-1">{plan.recall}</p><p>{linked ? "Linked to the assessment quest. Its completion clears this debrief automatically, without an extra task or a duplicate XP award." : t.guide}</p>{t.sid === "micro" && <p className="mt-1.5">Rehearsal: {plan.brief?.find(([k]) => k === "Practical rehearsal")?.[1]}</p>}</div></div>
              </div>
            </div>
          );
        })}
      </div>
      {all && <p className="mt-2 font-tech text-[10px] tracking-[0.18em] text-toxin stamp-in">✓ DEBRIEF COMPLETE · +200 XP</p>}
    </div>
  );
}

export interface VigilApi { toggle: () => void; pause: () => boolean; reset: () => void }
export const TIMER_KEY = "gotham-vigil-14";
function initialClock() {
  const fallback = { preset: 25, left: 1500, running: false, end: 0 };
  try {
    const t = JSON.parse(localStorage.getItem(TIMER_KEY) || "null");
    return t && [25, 50].includes(t.preset) && Number.isFinite(t.left) && t.left >= 0 && t.left <= t.preset * 60 && Number.isFinite(t.end) ? t as typeof fallback : fallback;
  } catch { return fallback; }
}

function VigilCard({ onLog, apiRef }: { onLog: (sec: number, completed: boolean) => void; apiRef: MutableRefObject<VigilApi | null> }) {
  const [initial] = useState(initialClock);
  const [preset, setPreset] = useState(initial.preset);
  const [left, setLeft] = useState(initial.left);
  const [running, setRunning] = useState(initial.running);
  const endAt = useRef(initial.end);
  const total = preset * 60;
  useEffect(() => {
    try { localStorage.setItem(TIMER_KEY, JSON.stringify({ preset, left, running, end: endAt.current })); } catch { /* timer works without storage */ }
  }, [left, running, preset]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      const l = Math.max(0, Math.round((endAt.current - Date.now()) / 1000));
      setLeft(l);
      if (l <= 0) {
        setRunning(false);
        setLeft(preset * 60);
        onLog(preset * 60, true);
      }
    }, 300);
    return () => clearInterval(id);
  }, [running, preset, onLog]);

  const start = () => { endAt.current = Date.now() + left * 1000; setRunning(true); };
  const pause = () => {
    const remaining = running ? Math.max(0, Math.ceil((endAt.current - Date.now()) / 1000)) : left;
    setLeft(remaining); setRunning(false);
    try { localStorage.setItem(TIMER_KEY, JSON.stringify({ preset, left: remaining, running: false, end: 0 })); } catch { /* in-memory timer */ }
    return running;
  };
  const abort = () => {
    setRunning(false);
    const elapsed = total - left;
    if (elapsed > 5) onLog(elapsed, false);
    setLeft(total);
  };
  useEffect(() => {
    apiRef.current = { toggle: () => { if (running) pause(); else start(); }, pause, reset: () => { setRunning(false); setPreset(25); setLeft(1500); endAt.current = 0; } };
    return () => { apiRef.current = null; };
  });

  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  const prog = 1 - left / total;
  return (
    <div className="hud-card clip-notch p-4">
      <div className="flex items-center justify-between">
        <p className="font-tech text-[10px] tracking-[0.26em] text-dim">FOCUS VIGIL</p>
        {running && <span className="vigil-pulse font-tech text-[10px] text-toxin tracking-widest">● ON WATCH</span>}
      </div>
      <div className="mt-3 flex items-center gap-4">
        <Ring pct={prog} size={72} stroke={5} color={running ? "#46E0A5" : "#2F9DFF"}>
          <Bat className={`w-7 ${running ? "text-toxin" : "text-volt/70"}`} />
        </Ring>
        <div className="flex-1">
          <p className="font-tech text-4xl text-steel leading-none">{mm}:{ss}</p>
          <div className="mt-2 flex gap-1.5">
            {[25, 50].map(m => (
              <button key={m} disabled={running || left < total}
                onClick={() => { setPreset(m); setLeft(m * 60); }}
                className={`btn-press font-tech text-[10px] px-2 py-1 border ${preset === m ? "border-volt/60 text-ice bg-volt/10" : "border-line text-dim hover:text-steel"} disabled:opacity-40`}>
                {m} MIN
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        <button onClick={running ? pause : start}
          className={`btn-press clip-notch-sm flex-1 font-display font-bold tracking-[0.2em] text-sm py-2.5 border ${running ? "border-amberx/60 text-amberx bg-amberx/10 hover:bg-amberx/20" : "border-volt/60 text-abyss bg-volt hover:bg-ice"}`}>
          {running ? "❚❚ PAUSE" : left < total ? "▶ RESUME" : "▶ START VIGIL"}
        </button>
        {(running || left < total) && (
          <button onClick={abort} className="btn-press clip-notch-sm px-3 font-display font-semibold tracking-widest text-xs border border-alarm/50 text-alarm hover:bg-alarm/10">
            ABORT
          </button>
        )}
      </div>
      <p className="mt-2 font-tech text-[9px] tracking-[0.14em] text-dim/80">EACH FULL 25 MIN LOGS +150 XP · KEY F</p>
    </div>
  );
}

function IntelCard({ day }: { day: number }) {
  const [off, setOff] = useState(0);
  const q = QUOTES[(day - 1 + off) % QUOTES.length];
  return (
    <div className="hud-card clip-notch p-4">
      <div className="flex items-center justify-between">
        <p className="font-tech text-[10px] tracking-[0.26em] text-dim">INCOMING TRANSMISSION</p>
        <button onClick={() => setOff(o => o + 1)} className="btn-press font-tech text-[9px] tracking-widest text-volt hover:text-ice border border-volt/30 px-2 py-0.5">NEXT ▸</button>
      </div>
      <p className="mt-3 font-display font-semibold text-lg leading-snug text-steel">“{q.q}”</p>
      <p className="mt-2 font-tech text-[10px] tracking-[0.24em] text-volt">— {q.by}</p>
    </div>
  );
}

export default function Side({ save, d, onTriage, onVigil, vigilRef }: {
  save: Save; d: Derived;
  onTriage: (sid: string, x: number, y: number) => void;
  onVigil: (sec: number, completed: boolean) => void;
  vigilRef: MutableRefObject<VigilApi | null>;
}) {
  return (
    <aside className="space-y-3 lg:sticky lg:top-[76px] self-start" aria-label="Command column">
      <NightCard save={save} d={d} />
      <TriageCard save={save} d={d} onToggle={onTriage} />
      <VigilCard onLog={onVigil} apiRef={vigilRef} />
      <IntelCard day={save.day} />
    </aside>
  );
}
