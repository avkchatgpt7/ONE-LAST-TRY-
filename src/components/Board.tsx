import { useEffect, useRef, useState, type Dispatch } from "react";
import { ArcReactor as Bat, CheckIcon, Ring } from "./Art";
import { activeSubjects, KIND_LABEL, loadTone, taskId, QUOTES, type Kind, type Subject, type Task } from "../data";
import { dueGates, gateColour, taskBaseXp, type Action, type Completion, type Derived, type Save } from "../game/logic";
import { DayBriefing, RevisionQueue } from "./StudyTools";
import { Icon } from "./Icons";

const KIND_CLS: Record<Kind, string> = {
  theory: "text-volt border-volt/40 bg-volt/10",
  practical: "text-ice border-ice/40 bg-ice/10",
  lab: "text-toxin border-toxin/40 bg-toxin/10",
  slide: "text-steel border-steel/30 bg-steel/5",
  exam: "text-amberx border-amberx/40 bg-amberx/10",
  drill: "text-amberx border-amberx/30 bg-amberx/5",
};

export function SectorRail({ save, d, activeSid, onSelect }: {
  save: Save; d: Derived; activeSid: string; onSelect: (sid: string) => void;
}) {
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    const current = nav.current?.querySelector<HTMLButtonElement>('[aria-current="page"]');
    if (nav.current && current && nav.current.scrollWidth > nav.current.clientWidth) {
      nav.current.scrollLeft += current.getBoundingClientRect().left - nav.current.getBoundingClientRect().left - 12;
    }
  }, [activeSid]);
  return (
    <nav ref={nav} aria-label="Sectors" className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible -mx-3 px-3 lg:mx-0 lg:px-0 pb-1 lg:pb-0 lg:sticky lg:top-[76px]">
      {activeSubjects(save.day).map((s, i) => {
        const sec = d.sector[s.id][save.day - 1];
        const active = s.id === activeSid;
        return (
          <button
            key={s.id} onClick={() => onSelect(s.id)} aria-current={active ? "page" : undefined}
            className={`btn-press clip-notch-sm shrink-0 min-w-[168px] lg:min-w-0 text-left px-3 py-2.5 border transition-all flex items-center gap-3 ${
              active ? "hud-card border-volt/60 shadow-[0_0_24px_-6px_rgba(47,157,255,0.4)]" : "border-line bg-panel/50 hover:border-volt/40"}`}
            style={active ? { borderLeftColor: s.hue, borderLeftWidth: 3 } : undefined}
          >
            <Ring pct={sec.total ? sec.done / sec.total : 0} size={40} stroke={3.5} color={s.hue}>
              {sec.secured ? <span style={{ color: s.hue }}><Bat className="w-5" /></span> : <span className="font-tech text-[10px] text-steel">{sec.done}/{sec.total}</span>}
            </Ring>
            <div className="min-w-0">
              <p className="font-tech text-[9px] tracking-[0.22em]" style={{ color: s.hue }}>
                {String(i + 1).padStart(2, "0")} · {s.code} {sec.secured && "✓"}
              </p>
              <p className={`font-display font-bold text-sm tracking-wide truncate ${active ? "text-steel" : "text-steel/80"}`}>{s.name}</p>
            </div>
          </button>
        );
      })}
      <div className="hidden lg:block hud-card clip-notch-sm px-3 py-2.5 mt-1">
        <p className="font-tech text-[9px] tracking-[0.2em] text-dim">FIELD KEYS</p>
        <p className="font-tech text-[10px] text-dim mt-1 leading-relaxed">1–8 SUBJECTS · ←→ DAY<br />F VIGIL · M MUTE · ESC CLOSE</p>
      </div>
    </nav>
  );
}

function TaskRow({ task, hue, idx, done, mask, onToggle }: {
  task: Task; hue: string; idx: number; mask?: number;
  done: Completion | undefined; onToggle: (i: number, kind: Kind, x: number, y: number) => void;
}) {
  const detailCount = task.members?.length ?? 0;
  const studyUnits = detailCount + 1;
  const hasDetails = detailCount > 0;
  const [float, setFloat] = useState<{ xp: number; key: number } | null>(null);
  const floatTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wasDone = useRef(!!done);
  useEffect(() => () => { if (floatTimer.current) clearTimeout(floatTimer.current); }, []);
  useEffect(() => {
    if (done && !wasDone.current) {
      if (floatTimer.current) clearTimeout(floatTimer.current);
      setFloat({ xp: done.xp, key: Date.now() });
      floatTimer.current = setTimeout(() => setFloat(null), 1100);
    }
    wasDone.current = !!done;
  }, [done]);

  return (
    <div data-kind={task.kind} className={`relative border transition-colors clip-notch-sm ${done ? "border-line/60 bg-panel/40" : "border-line bg-panel/70 hover:border-volt/40"}`}
      style={done ? { borderLeftColor: hue, borderLeftWidth: 3 } : undefined}>
      <div className="flex items-start gap-2.5 p-2.5 sm:p-3">
        <button
          onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); onToggle(idx, task.kind, r.left + r.width / 2, r.top + r.height / 2); }}
          aria-pressed={!!done}
          aria-label={done ? `Unsecure: ${task.title}` : `Secure: ${task.title}`}
          title={hasDetails ? `Main task with ${detailCount} linked details` : done ? "Mark this quest incomplete" : "Mark this quest complete after studying"}
          className={`btn-press clip-notch-sm shrink-0 w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center border-2 transition-colors ${
            done ? "border-volt bg-volt/20 text-ice" : "border-volt/35 bg-abyss/60 text-dim hover:border-volt hover:text-ice"}`}
        >
          {done ? <CheckIcon className="w-5 h-5 stamp-in" /> : <span className="font-tech text-xs">{String(idx + 1).padStart(2, "0")}</span>}
        </button>

        <div className="flex-1 min-w-0 text-left py-0.5">
          <p className={`font-display font-semibold text-[15px] sm:text-base leading-snug tracking-wide ${done ? "text-dim line-through decoration-volt/50 decoration-1" : "text-steel"}`}>
            {task.title}
          </p>
          {(task.kind === "practical" || task.kind === "slide" || task.kind === "lab") && task.guide && (
            <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-steel/80 border-l-2 border-ice/35 pl-2.5 whitespace-pre-wrap">{task.guide}</p>
          )}
          <div className="mt-1 flex flex-wrap items-center gap-1.5">
            <span className={`font-tech text-[9px] tracking-[0.12em] border px-1.5 py-0.5 ${KIND_CLS[task.kind]}`}>{KIND_LABEL[task.kind]} / {task.ref}</span>
            {hasDetails && <span className="quest-bundle-label" title="Open to see the linked subtopics and supporting details."><Icon name="layers" size={11} />MORE INFO · {detailCount}</span>}
            <span className={`font-tech text-[10px] ${done ? "text-ice" : "text-dim"}`}>
              {done ? `+${done.xp} XP` : `+${taskBaseXp(task.kind, studyUnits)} XP`}
            </span>
            
            {mask !== undefined && mask !== 7 && <span className={`review-status ${gateColour(mask)}`}>{gateColour(mask)} / recall</span>}
          </div>
        </div>
      </div>

      {hasDetails && task.members && (
        <details className="border-t border-line/70 px-3 py-2.5">
          <summary className="cursor-pointer select-none font-tech text-[10px] tracking-[0.16em] text-ice/80 hover:text-ice">
            MORE INFO · {detailCount} LINKED DETAILS
          </summary>
          <ul className="mt-2 grid gap-1.5 pl-4 list-disc text-xs leading-relaxed text-dim">
            {task.members.map((member, memberIndex) => (
              <li key={memberIndex}>{member.title}</li>
            ))}
          </ul>
        </details>
      )}

      {float && (
        <span key={float.key} className="xp-float pointer-events-none absolute right-3 top-1 font-display font-bold text-ice text-lg glow-text">
          +{float.xp}
        </span>
      )}
    </div>
  );
}

export function TaskBoard({ save, d, subject, onToggle, dispatch, onGrade }: {
  save: Save; d: Derived; subject: Subject;
  dispatch: Dispatch<Action>; onGrade: (id: string) => void;
  onToggle: (i: number, kind: Kind, x: number, y: number) => void;
}) {
  const day = save.day;
  const plan = subject.days[day - 1];
  const sec = d.sector[subject.id][day - 1];
  const tone = loadTone(plan.load);
  const [tab, setTab] = useState<"quests" | "brief" | "notes">("quests");
  const due = subject.id === "neuro" ? dueGates(save, day) : [];
  const openNotes = save.notes.filter(n => !n.resolved && n.sid === subject.id && n.day <= day).length + due.length;
  const counsel = QUOTES[(day - 1) % QUOTES.length];
  return (
    <section aria-label={`${subject.name} mission board`}>
      <div className="hud-card clip-notch p-4 sm:p-5">
        <div className="board-heading flex flex-wrap items-start gap-3">
          <div className="board-intro min-w-0 flex-1">
            <p className="font-tech text-[10px] tracking-[0.26em]" style={{ color: subject.hue }}>
              SECTOR · {subject.code} — {subject.name.toUpperCase()}
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-steel tracking-wide leading-tight mt-1">{plan.title}</h2>
            <p className="text-sm text-dim italic mt-1">{subject.tag}</p>
            {plan.tasks.some(t => (t.members?.length ?? 0) > 0) && <p className="board-grouping-note"><Icon name="layers" size={12} />Every main topic, theory item and practical has its own task. Subtopics and supporting details are tucked inside MORE INFO.</p>}
          </div>
          <div className="board-meter flex items-center gap-3">
            <span className={`font-tech text-[10px] tracking-[0.18em] border px-2 py-1 ${tone.cls}`}>{tone.label}</span>
            <Ring pct={sec.total ? sec.done / sec.total : 0} size={54} stroke={4} color={subject.hue}>
              <span className="font-tech text-[11px] text-steel">{sec.done}/{sec.total}</span>
            </Ring>
          </div>
        </div>
        <div className="mt-3 h-1 bg-abyss/80 overflow-hidden">
          <div className="h-full" style={{ width: `${sec.total ? (sec.done / sec.total) * 100 : 0}%`, background: `linear-gradient(90deg, ${subject.hue}, #6FD8FF)`, transition: "width 0.45s cubic-bezier(0.2,0.9,0.3,1)", boxShadow: `0 0 12px ${subject.hue}` }} />
        </div>
      </div>

      {sec.secured && (
        <div className="relative overflow-hidden clip-notch-sm mt-3 border border-volt/50 bg-volt/10 px-4 py-3 flex items-center gap-3">
          <div className="secured-sweep absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-ice/20 to-transparent" />
          <Bat className="w-8 text-volt stamp-in" />
          <div>
            <p className="font-display font-bold tracking-[0.2em] text-ice">SECTOR SECURED</p>
            <p className="font-tech text-[10px] text-dim tracking-wider">+250 XP BONUS BANKED · {subject.code} IS SECURED TODAY</p>
          </div>
        </div>
      )}

      <div className="mt-3 border-l-2 border-amberx/70 bg-amberx/5 px-3 py-2.5"><p className="font-tech text-[9px] tracking-[0.2em] text-amberx">GUIDANCE FROM KRISHNA</p><p className="mt-1 text-sm leading-relaxed text-steel">“{counsel.q}”</p><p className="mt-1 font-tech text-[9px] tracking-widest text-amberx/80">{counsel.by}</p></div>
      <div className="study-tabs" aria-label="Dossier views">{([['quests', 'Tasks'], ['brief', 'Night briefing'], ['notes', 'Recall & notes']] as const).map(([value, label]) => <button key={value} className={tab === value ? 'selected' : ''} onClick={() => setTab(value)} aria-pressed={tab === value}>{label}{value === 'notes' && openNotes > 0 && <small>{openNotes}</small>}</button>)}</div>
      {tab === "brief" && <DayBriefing subject={subject} day={day} />}
      {tab === "notes" && <RevisionQueue key={subject.id} save={save} subject={subject} dispatch={dispatch} onGrade={onGrade} />}
      {tab === "quests" && <>{due.length > 0 && <button className="recall-alert" onClick={() => setTab("notes")}>{due.length} flagged {due.length === 1 ? "topic" : "topics"} due for recall. Review before new material.</button>}
      <div className="space-y-2" key={`${subject.id}-${day}`}>
        {plan.tasks.length === 0 && <div className="hud-card border border-dashed border-line p-5 text-sm text-dim"><p className="font-tech text-[10px] tracking-[0.2em] text-amberx">SUBJECT WINDOW NOT ACTIVE</p><p className="mt-2">{subject.name} is scheduled for a different part of the 42-day campaign. Its quests will appear on the assigned start day.</p></div>}
        {plan.tasks.map((t, i) => (
          <TaskRow key={i} task={t} hue={subject.hue} idx={i} mask={save.gates[taskId(subject.id, day, i)]} done={save.done[taskId(subject.id, day, i)]} onToggle={onToggle} />
        ))}
      </div></>}
    </section>
  );
}
