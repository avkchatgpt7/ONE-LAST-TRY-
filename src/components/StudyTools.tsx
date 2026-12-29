import { useState, type Dispatch } from "react";
import { NIGHTS, SUBJECTS, TASK_INDEX, TOTAL_TASKS, QUOTES, type Brief, type Subject } from "../data";
import { gateColour, taskBaseXp, type Action, type Save } from "../game/logic";
import { Modal } from "./Overlays";
import { Icon } from "./Icons";
import { zipSync } from "fflate";

export function BriefList({ items }: { items: Brief[] }) {
  return <dl className="brief-list">{items.map(([label, text], i) => <div key={i}><dt>{label}</dt><dd>{text}</dd></div>)}</dl>;
}
export function DayBriefing({ subject, day }: { subject: Subject; day: number }) {
  const plan = subject.days[day - 1];
  const counsel = QUOTES[(day - 1) % QUOTES.length];
  return <div className="study-sheet rise-in">
    <p className="eyebrow">FIELD BRIEFING / DAY {String(day).padStart(2, "0")}</p>
    <h3>Daily subject overview</h3>
    <div className="brief-grouping-note"><Icon name="layers" size={15} /><p><strong>Main-task hierarchy.</strong> Each theory, practical, dissection, laboratory, slide, recall and assessment task is checked independently. Supporting subtopics and explanations stay nested under MORE INFO.</p></div>
    <BriefList items={plan.brief || []} />
    <div className="mt-4 border-l-2 border-amberx/70 bg-amberx/5 px-3 py-3"><p className="font-tech text-[9px] tracking-[0.2em] text-amberx">KRISHNA GUIDANCE FOR TODAY</p><p className="mt-1 text-sm leading-relaxed text-steel">“{counsel.q}”</p><p className="mt-1 font-tech text-[9px] tracking-widest text-amberx/80">{counsel.by}</p></div>
    <details className="field-details"><summary>Subject protocol<Icon name="down" size={14} /></summary><BriefList items={subject.protocol || []} /></details>
    {day === NIGHTS && <details className="field-details"><summary>Final revision handoff<Icon name="down" size={14} /></summary><BriefList items={subject.handoff || []} /></details>}
  </div>;
}

const logOptions: Record<string, string[]> = {
  stats: ["Formula / method", "Calculation", "Interpretation", "Weak topic"],
  ethics: ["Ethical principle", "Case analysis", "Argumentation", "Weak topic"],
  social: ["MCQ error", "Definition / classification", "Calculation", "PYQ skeleton"],
  anat: ["I / Identification", "L / Latin spelling", "O / Orientation", "R / Relationship"],
  neuro: ["Recall", "Diagram", "Verbal explanation", "Pin identification"],
  micro: ["Retrieval", "Practical interpretation", "Clinical comparison"],
  bg: ["Red / Relearn", "Yellow / Rehearse", "Speaking"],
  organs: ["Slide identification", "Embryology", "Vessels and nerves", "Below 85%"],
};

export function RevisionQueue({ save, subject, dispatch, onGrade }: { save: Save; subject: Subject; dispatch: Dispatch<Action>; onGrade: (id: string) => void }) {
  const [text, setText] = useState("");
  const [tag, setTag] = useState(logOptions[subject.id][0]);
  const notes = save.notes.filter(n => n.sid === subject.id && n.day <= save.day);
  const failed = subject.id === "neuro" ? Object.entries(save.gates).filter(([id, mask]) => mask !== 7 && (TASK_INDEX.get(id)?.day ?? Infinity) <= save.day) : [];
  const [showResolved, setShowResolved] = useState(false);
  const shown = notes.filter(n => showResolved || !n.resolved);
  const exportNotes = () => {
    const entries = save.notes.map(n => `${SUBJECTS.find(s => s.id === n.sid)?.name} | Day ${n.day} | ${n.category} | ${n.resolved ? "Rechecked" : "Open"}\n${n.text}`);
    for (const [id, mask] of Object.entries(save.gates)) {
      const m = TASK_INDEX.get(id);
      if (m && mask !== 7) entries.push(`Neuroanatomy | Day ${m.day} | ${gateColour(mask)}\n${m.task.ref}. ${m.task.title}`);
    }
    const url = URL.createObjectURL(new Blob([`JARVIS // OPERATION KURUKSHETRA\n42-day campaign revision handoff | 30 Dec 2026 - 9 Feb 2027\n\n${entries.join("\n\n") || "No entries recorded."}`], { type: "text/plain;charset=utf-8" }));
    const a = document.createElement("a"); a.href = url; a.download = "jarvis-kurukshetra-revision-handoff.txt"; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return <div className="study-sheet rise-in">
    <p className="eyebrow">PERSISTENT FIELD NOTES</p><h3>Revision queue</h3>
    <p className="sheet-intro">Keep the exact thing you missed. Re-test it at the next recall, then mark it cleared.</p>
    {failed.map(([id, mask]) => {
      const m = TASK_INDEX.get(id)!;
      return <button key={id} className="recall-entry" onClick={() => onGrade(id)}><span className={`grade-light ${gateColour(mask)}`} /><span><small>{gateColour(mask).toUpperCase()} / {m.day < save.day ? "DUE FOR RECALL" : m.day === NIGHTS ? "FINAL REVISION QUEUE" : `RECALL DAY ${String(m.day + 1).padStart(2, "0")}`}</small>{m.task.ref}. {m.task.title}</span><Icon name="arrow" size={16} /></button>;
    })}
    <form className="note-form" onSubmit={e => {
      e.preventDefault(); if (!text.trim()) return;
      dispatch({ type: "note-add", note: { id: crypto.randomUUID?.() || `${Date.now()}-${Math.random()}`, sid: subject.id, day: save.day, text: text.trim(), category: tag, resolved: false } }); setText("");
    }}>
      <label htmlFor="note-category">{subject.id === "anat" ? "Error dimension" : "Entry type"}</label>
      <select id="note-category" value={tag} onChange={e => setTag(e.target.value)}>{logOptions[subject.id].map(x => <option key={x}>{x}</option>)}</select>
      <label htmlFor="new-note">What needs another pass?</label>
      <textarea id="new-note" value={text} onChange={e => setText(e.target.value)} maxLength={1200} placeholder={subject.id === "anat" ? "e.g. Recheck the structures in the cubital fossa." : "A missed structure, a difficult distinction, a question..."} rows={3} />
      <button className="secondary-control" disabled={!text.trim()}><Icon name="plus" size={15} />Add field note</button>
    </form>
    <div className="queue-heading"><span>{notes.filter(n => !n.resolved).length} OPEN NOTES</span><button onClick={() => setShowResolved(p => !p)}>{showResolved ? "Hide cleared" : "Show cleared"}</button></div>
    {shown.length === 0 && <p className="empty-note">No {showResolved ? "saved" : "open"} notes for this subject through Night {save.day}.</p>}
    {shown.map(n => <div className={`saved-note ${n.resolved ? "resolved" : ""}`} key={n.id}>
      <button className="note-check" aria-label={n.resolved ? "Reopen note" : "Mark note rechecked"} aria-pressed={n.resolved} onClick={() => dispatch({ type: "note-toggle", id: n.id })}>{n.resolved && <Icon name="check" size={14} />}</button>
      <div><small>N{String(n.day).padStart(2, "0")} / {n.category}</small><p>{n.text}</p></div>
      <button className="note-remove" aria-label="Remove note" onClick={() => dispatch({ type: "note-delete", id: n.id })}><Icon name="trash" size={14} /></button>
    </div>)}
    <button className="text-action" onClick={exportNotes}><Icon name="download" size={14} />Export all subjects' final revision handoff</button>
  </div>;
}

function SheetHeader({ kicker, title, close }: { kicker: string; title: string; close: () => void }) {
  return <div className="sheet-header"><div><p className="eyebrow">{kicker}</p><h2>{title}</h2></div><button className="sheet-close" onClick={close} aria-label="Close dialog"><Icon name="close" size={17}/></button></div>;
}
export function GateReview({ id, save, onClose, onSave }: { id: string; save: Save; onClose: () => void; onSave: (mask: number) => void }) {
  const [mask, setMask] = useState(save.gates[id] ?? 0);
  const task = TASK_INDEX.get(id)!;
  const members = task.task.members ?? [];
  const gates = [["Closed-book recall", `Recall at least 80% of the key points${members.length > 1 ? " across every included topic" : ""}, checked against the book.`], ["Diagram reproduction", `Reproduce the required diagram${members.length > 1 ? "s" : ""} with every major structure correctly placed on a blank page.`], ["Verbal explanation", `Give a clear, correctly sequenced explanation${members.length > 1 ? " of each included topic" : " for 2-3 minutes"}.`]];
  return <Modal label="Three-gate assessment" onClose={onClose}><div className="modal-pad">
    <SheetHeader kicker={`NEUROANATOMY / TOPIC ${task.task.ref}`} title="Three-gate assessment" close={onClose} />
    <p className="assessment-title">{task.task.title}</p><p className="sheet-intro">Select the gates you passed. They verify one objective, not three separate tasks.</p>
    {members.length > 1 && <div className="gate-bundle-note"><Icon name="layers" size={15} /><span>{members.length} topics in this quest: {members.map(m => `${m.ref}. ${m.title}`).join(" + ")}. Pass the gates for every included topic.</span></div>}
    <div className="gate-options">{gates.map(([name, desc], i) => <button key={name} aria-pressed={!!(mask & 1 << i)} onClick={() => setMask(m => m ^ 1 << i)} className={mask & 1 << i ? "passed" : ""}><span className="gate-number">{mask & 1 << i ? <Icon name="check" size={16}/> : `0${i + 1}`}</span><span><strong>{name}</strong><small>{desc}</small></span></button>)}</div>
    <p className="grade-result"><span className={`grade-light ${gateColour(mask)}`} />{mask === 7 ? "Green: objective cleared for completion." : `${gateColour(mask) === "amber" ? "Amber" : "Red"}: saved to ${task.day === NIGHTS ? "your final revision queue" : "the next day's recall"}. No XP until all gates pass.`}</p>
    {mask === 7 && <p className="mt-3 font-tech text-xs text-ice">+{taskBaseXp(task.task.kind, members.length || 1)} BASE XP / ONE QUEST</p>}
    <div className="modal-actions"><button className="primary-control" onClick={() => onSave(mask)}>{mask === 7 ? "Secure objective" : "Save for recall"}<Icon name="arrow" size={16}/></button>{mask !== 7 && <button className="secondary-control" onClick={() => onSave(7)}><Icon name="check" size={14} />Confirm all three passed</button>}</div>
  </div></Modal>;
}

export function MissionBriefing({ onClose, onStart, save }: { onClose: () => void; onStart: () => void; save: Save }) {
  const [tab, setTab] = useState<"overview" | "handoff">("overview");
  return <Modal label="Mission briefing" onClose={onClose}><div className="modal-pad">
    <SheetHeader kicker="STARK INDUSTRIES / JARVIS FIELD MANUAL" title="Mission briefing" close={onClose} />
    <div className="study-tabs"><button className={tab === "overview" ? "selected" : ""} onClick={() => setTab("overview")}>Campaign protocol</button><button className={tab === "handoff" ? "selected" : ""} onClick={() => setTab("handoff")}>Final revision handoff</button></div>
    {tab === "overview" ? <><BriefList items={[["Your mission", `Complete eight subject dossiers across 45 days, 26 December 2026–8 February 2027. There are ${TOTAL_TASKS} independently checkable tasks.`], ["The 45-day campaign", "All eight source plans are mapped to their assigned campaign windows. Main theory, practical, dissection, laboratory, slide, recall and assessment items are separate tasks; supporting subtopics stay nested under MORE INFO."], ["Major quests", `Each subject keeps its daily syllabus items, practicals, slides, speaking drills, calculations, MCQs and checkpoints as separate independently checkable quests. There are ${TOTAL_TASKS} checkable quests.`], ["Secure a quest", "Use the numbered control after studying. Each neuroanatomy theory quest uses three self-assessed gates: closed-book recall, diagram reproduction and verbal explanation. Practicals, microbiology labs, slide sets and assessments remain independently checkable."], ["Build your streak", "Complete every subject active on that campaign day to secure it. Each sector earns 250 bonus XP. A fully secured day earns 1,000 XP plus 100 times its consecutive-day streak. A 90-second momentum chain increases quest XP up to 2x."], ["Focus and records", "Choose a 25- or 50-minute focus vigil. Every full 25 minutes logged earns 150 XP. Your quests, review notes, ranks and best nights are saved on this device."], ["Field controls", "Enter: deploy. 1-8: select a subject. Left/right: change day. F: focus timer. M: sound. P: pause session. Escape: close a dialog."]]}/>
    {save.migrated !== undefined && <p className="migration-note">Your previous campaign remains untouched. {save.migrated} unambiguous legacy objectives were carried into this run; review the new syllabus before relying on old checks.</p>}
    {SUBJECTS.map(s => <details key={s.id} className="field-details"><summary>{s.name}<Icon name="down" size={14} /></summary><BriefList items={s.protocol || []}/></details>)}
    <button className="primary-control mt-5" onClick={onStart}>Enter campaign day {String(save.day).padStart(2, "0")}<Icon name="arrow" size={16} /></button></> : <><p className="sheet-intro">The 45-day campaign runs from 26 December 2026 to 8 February 2027. Subject availability follows each subject’s assigned campaign window.</p>{SUBJECTS.map(s => <details key={s.id} className="field-details" open={s.id === "neuro" || undefined}><summary>{s.name}<Icon name="down" size={14} /></summary><BriefList items={s.handoff || []}/></details>)}</>}
  </div></Modal>;
}
export function InstallGuide({ onClose }: { onClose: () => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const download = async () => {
    setBusy(true); setError("");
    try {
      let blob: Blob;
      if (import.meta.env.DEV) {
        const res = await fetch("./downloads/jarvis-kurukshetra-offline.zip");
        if (!res.ok || res.headers.get("content-type")?.includes("text/html")) throw new Error();
        blob = await res.blob();
      } else {
        const files: Record<string, Uint8Array> = {};
        await Promise.all(["index.html", "manifest.webmanifest", "sw.js", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"].map(async path => {
          const res = await fetch(`./${path}`); if (!res.ok) throw new Error();
          files[path] = new Uint8Array(await res.arrayBuffer());
        }));
        blob = new Blob([new Uint8Array(zipSync(files, { level: 6 })).buffer], { type: "application/zip" });
      }
      const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = "jarvis-kurukshetra-offline.zip"; a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch { setError("The package could not be downloaded. Open the hosted planner online and try again."); }
    finally { setBusy(false); }
  };
  return <Modal label="Home screen setup" onClose={onClose}><div className="modal-pad">
    <SheetHeader kicker="PERSONAL BATCOMPUTER" title="Home screen setup" close={onClose} />
    <div className="install-preview"><img src="./icons/icon-192.png" width="58" height="58" alt="JARVIS app icon"/><div><strong>JARVIS // KURUKSHETRA</strong><small>45-day exam campaign</small></div></div>
    <BriefList items={[["iPhone / Safari", "Open your hosted planner in Safari. Tap Share, choose Add to Home Screen, enable Open as Web App if shown, then Add."], ["Android / Chrome", "Open the hosted planner in Chrome. Use the three-dot menu, choose Install app or Add to Home screen, then confirm."], ["Deploy with Cloudflare Pages", "Connect the GitHub repository to Cloudflare Pages. Use npm ci && npm run build as the build command and dist as the output directory. Add the two VITE_SUPABASE environment variables in the Cloudflare Pages project settings, then redeploy."], ["Offline and local saves", "Open the hosted app once online so it can cache the game. Progress is local to this browser and site address, not synced between devices. Clearing site data also clears the save."]]} />
    <button className="primary-control" onClick={download} disabled={busy}><Icon name="download" size={16}/>{busy ? "Preparing package..." : "Download offline site package"}</button>{error && <p role="alert" className="text-alarm mt-3 text-sm">{error}</p>}
  </div></Modal>;
}