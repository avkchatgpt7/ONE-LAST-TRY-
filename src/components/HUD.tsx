import { useEffect, useRef, useState } from "react";
import { ArcReactor } from "./Art";
import { campaignClock, dateOf, fmtDate, NIGHTS } from "../data";
import type { Derived, Save } from "../game/logic";

function useCountUp(v: number) {
  const [disp, setDisp] = useState(v);
  const cur = useRef(v);
  useEffect(() => {
    const from = cur.current, to = v;
    if (from === to) return;
    const t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 550);
      const val = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3)));
      cur.current = val; setDisp(val);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [v]);
  return disp;
}

const IconBtn = ({ label, onClick, children, active = false }: { label: string; onClick: () => void; children: React.ReactNode; active?: boolean }) => (
  <button
    onClick={onClick} title={label} aria-label={label}
    className={`btn-press clip-notch-sm w-10 h-10 flex items-center justify-center border transition-colors ${active ? "border-volt/60 bg-volt/15 text-ice" : "border-line bg-panel/70 text-dim hover:text-ice hover:border-volt/50"}`}
  >
    {children}
  </button>
);

export default function HUD({
  save, d, now, comboChain, comboUntil, onDay, onMute, onMap, onRecords, onHome, onPause,
}: {
  save: Save; d: Derived; now: number; comboChain: number; comboUntil: number;
  onDay: (day: number) => void; onMute: () => void; onMap: () => void; onRecords: () => void;
  onHome: () => void; onPause: () => void;
}) {
  const xp = useCountUp(d.totalXp);
  const clock = campaignClock();
  const comboActive = comboChain >= 2 && now < comboUntil;
  const mult = Math.min(2, 1 + 0.1 * (comboChain - 1));
  const remaining = Math.max(0, Math.min(1, (comboUntil - now) / 90000));
  const streak = d.streak;

  return (
    <header className="mission-hud sticky top-0 z-40 border-b border-line bg-abyss/85 backdrop-blur-md">
      <div className="hud-inner mx-auto max-w-[1500px] px-3 sm:px-5 py-2 flex flex-wrap items-center gap-x-4 gap-y-2">
        <button className="hud-brand flex items-center gap-2.5 min-w-0 text-left" onClick={onHome} aria-label="Return to command center">
          <ArcReactor className="w-10 text-volt signal-pulse shrink-0" />
          <div className="leading-none">
            <p className="font-display font-bold tracking-[0.18em] text-steel text-sm sm:text-base">JARVIS <span className="text-volt">KURUKSHETRA</span></p>
            <p className="hidden md:block font-tech text-[9px] tracking-[0.24em] text-dim mt-1">STARK INDUSTRIES // FIELD COMMAND</p>
          </div>
        </button>

        <div className="hud-day flex items-center gap-1.5 order-3 sm:order-none w-full sm:w-auto justify-center">
          <button onClick={() => onDay(save.day - 1)} disabled={save.day <= 1} aria-label="Previous campaign day"
            className="btn-press clip-notch-sm w-9 h-9 border border-line bg-panel/70 text-steel disabled:opacity-30 hover:border-volt/50 font-display font-bold text-lg">‹</button>
          <div className="text-center px-2 min-w-[128px]">
            <p className="font-tech text-[10px] tracking-[0.22em] text-dim">
              DAY {String(save.day).padStart(2, "0")} / {NIGHTS}
              {clock.phase === "live" && clock.night === save.day && <span className="ml-2 text-toxin">● LIVE</span>}
              {d.secured[save.day - 1] && <span className="ml-2 text-volt">SECURED ✓</span>}
            </p>
            <p className="font-display font-bold text-steel tracking-[0.14em] text-base leading-tight">{fmtDate(dateOf(save.day))}</p>
          </div>
          <button onClick={() => onDay(save.day + 1)} disabled={save.day >= NIGHTS} aria-label="Next campaign day"
            className="btn-press clip-notch-sm w-9 h-9 border border-line bg-panel/70 text-steel disabled:opacity-30 hover:border-volt/50 font-display font-bold text-lg">›</button>
        </div>

        <div className="hud-controls flex items-center gap-2 sm:gap-3 ml-auto"><div className="hud-scores flex items-center gap-2 sm:gap-3">
          {comboActive && (
            <div className="hud-combo clip-notch-sm border border-amberx/50 bg-amberx/10 px-2.5 py-1 text-center">
              <p className="font-display font-bold text-amberx text-sm leading-none">×{mult.toFixed(1)} <span className="text-[9px] tracking-[0.2em]">MOMENTUM</span></p>
              <div className="mt-1 h-0.5 w-16 bg-amberx/20"><div className="h-full bg-amberx" style={{ width: `${remaining * 100}%`, transition: "width 0.4s linear" }} /></div>
            </div>
          )}

          <div className={`hud-streak clip-notch-sm border px-2.5 py-1.5 flex items-center gap-1.5 ${streak > 0 ? "border-amberx/50 bg-amberx/10" : "border-line bg-panel/70"}`}
            title={`Campaign streak: ${streak} · Best: ${Math.max(d.bestRun, save.records.best)}`}>
            <svg viewBox="0 0 24 24" className={`w-4 h-4 ${streak > 0 ? "text-amberx" : "text-dim"}`} fill="currentColor" aria-hidden>
              <path d="M12 2 C13 6 17 8 17 13 A5 5 0 0 1 7 13 C7 11 8 9.5 9 8 C9 10 10 11 11 11 C10.5 8 11 4.5 12 2 Z" />
            </svg>
            <span className={`font-display font-bold text-sm leading-none ${streak > 0 ? "text-amberx" : "text-dim"}`}>{streak}<span className="text-[10px]"> DAY{streak === 1 ? "" : "S"}</span></span>
          </div>

          <div className="hud-xp text-right leading-none">
            <p className="font-tech text-ice text-base sm:text-lg leading-none">{xp.toLocaleString()} <span className="text-[10px] text-dim">XP</span></p>
            <p className="font-display font-semibold text-[10px] tracking-[0.18em] text-volt mt-0.5">{d.rankName}</p>
            <div className="mt-1 h-0.5 w-24 sm:w-32 bg-volt/15 ml-auto">
              <div className="h-full bg-volt" style={{ width: `${d.rankProgress * 100}%`, transition: "width 0.5s" }} />
            </div>
          </div>

          </div><div className="hud-utilities flex items-center gap-2">
          <IconBtn label="Pause session (P)" onClick={onPause}><svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden><path d="M5 4h5v16H5zM14 4h5v16h-5z" /></svg></IconBtn>
          <IconBtn label={save.muted ? "Unmute (M)" : "Mute all sound (M)"} onClick={onMute}>
            {save.muted ? (
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 9v6h4l5 4V5L8 9H4Z" fill="currentColor" stroke="none" /><path d="M16 9l5 6M21 9l-5 6" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 9v6h4l5 4V5L8 9H4Z" fill="currentColor" stroke="none" /><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" /></svg>
            )}
          </IconBtn>
          <IconBtn label="Campaign map" onClick={onMap}>
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" /></svg>
          </IconBtn>
          <IconBtn label="Records & commendations" onClick={onRecords}>
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z" /><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4" /></svg>
          </IconBtn>
        </div></div>
      </div>
    </header>
  );
}
