import type { CSSProperties } from "react";
import { ArcReactor } from "./Art";
import { Icon } from "./Icons";
import { activeSubjects, dateOf, NIGHTS, QUOTES } from "../data";
import type { Derived, Save } from "../game/logic";
import watch from "../assets/kurukshetra-command.webp";
import brain from "../assets/neuro.webp";
import skeleton from "../assets/anat.webp";
import bacteria from "../assets/micro.webp";
import book from "../assets/bg.webp";
import heart from "../assets/organs.webp";

const art: Record<string, string> = { anat: skeleton, organs: heart, neuro: brain, micro: bacteria, bg: book, social: skeleton, stats: bacteria, ethics: book };
const scope: Record<string, string> = {
  anat: "Theory / practical dissection / pin identification",
  organs: "Theory / practical dissection / histology slides",
  neuro: "Theory / pathways / specimen identification",
  micro: "Theory / laboratory practicals",
  bg: "Grammar / vocabulary / medical speaking",
  social: "MCQs / calculations / public health",
  stats: "Formulas / calculations / interpretation",
  ethics: "Principles / cases / ethical reasoning",
};
export type HomePanel = "map" | "records" | "briefing" | "install";
type Props = { save: Save; d: Derived; onStart: (day?: number, sid?: string) => void; onPanel: (panel: HomePanel) => void; onMute: () => void };

export default function Boot({ save, d, onStart, onPanel, onMute }: Props) {
  const number = (n: number) => String(n).padStart(2, "0");
  const resume = d.doneCount > 0 || save.vigil > 0;
  const counsel = QUOTES[(save.day - 1) % QUOTES.length];
  const visibleSubjects = activeSubjects(save.day);
  return (
    <div className="command-home">
      <header className="home-header">
        <div className="home-width header-row">
          <a className="wayne-lockup" href="#overview" aria-label="Stark Industries, Kurukshetra command center">
            <ArcReactor className="wayne-bat" />
            <span className="wayne-wordmark">STARK<span>INDUSTRIES // KURUKSHETRA</span></span>
          </a>
          <nav className="home-nav" aria-label="Main navigation">
            <a className="nav-current" href="#overview"><Icon name="grid" size={14} /><span>Command center</span></a>
            <button onClick={() => onPanel("map")} aria-label="Campaign map"><Icon name="calendar" size={15} /><span>Campaign map</span></button>
            <button onClick={() => onPanel("records")} aria-label="Records"><Icon name="trophy" size={15} /><span>Records</span></button>
          </nav>
          <div className="terminal-status"><i />SYSTEM ONLINE</div>
          <button className="sound-switch" onClick={onMute} title={save.muted ? "Enable sound (M)" : "Mute sound (M)"} aria-label={save.muted ? "Enable sound" : "Mute sound"}><Icon name={save.muted ? "mute" : "volume"} size={18} /></button>
        </div>
      </header>

      <main id="overview">
        <section className="campaign-hero" aria-label="JARVIS Operation Kurukshetra campaign">
          <img className="hero-art" src={watch} alt="A cinematic night skyline prepared for the Stark Industries command centre." fetchPriority="high" />
          <div className="hero-shade" />
          <div className="stark-interface" aria-hidden="true">
            <div className="stark-readout stark-readout-top"><span>STARK INDUSTRIES</span><b>LAB / 07</b><i>SECURE UPLINK</i></div>
            <div className="stark-reticle"><span className="reticle-ring reticle-ring-a" /><span className="reticle-ring reticle-ring-b" /><span className="reticle-core" /><i className="reticle-cross reticle-cross-h" /><i className="reticle-cross reticle-cross-v" /><b>ARC REACTOR / ONLINE</b></div>
            <div className="stark-telemetry"><span>POWER CORE</span><strong>98.7<span>%</span></strong><i><b /></i><small>OUTPUT NOMINAL</small><span className="telemetry-divider" /><span>NEURAL LINK</span><strong>ACTIVE</strong><small>J.A.R.V.I.S. // CONNECTED</small></div>
            <div className="stark-corner-mark">MK / XLVII <span>—</span> FIELD SYSTEMS</div>
          </div>
          <div className="hero-content home-width">
            <div className="hero-kicker entrance enter-1"><span className="signal-stripes"><i /><i /><i /></span> STARK INDUSTRIES / JARVIS COMMAND <span className="kicker-slash">/</span> OPERATION KURUKSHETRA</div>
            <h1 className="entrance enter-2"><span>JARVIS</span><strong>OPERATION KURUKSHETRA</strong></h1>
            <p className="hero-copy entrance enter-3">Forty days. Eight disciplines. One campaign.</p>
            <div className="mission-dates entrance enter-3"><Icon name="calendar" size={15} /><time dateTime="2027-01-01">01 JAN 2027</time><span className="date-rule" /><time dateTime="2027-02-09">09 FEB 2027</time></div>
            <div className="hero-actions entrance enter-4">
              <button className="deploy-button" onClick={() => onStart()}><Icon name="play" size={14} /><span>{resume ? "Resume" : "Initiate"} level {number(save.day)}</span><Icon className="deploy-arrow" name="arrow" size={17} /></button>
              <button className="brief-button" onClick={() => onPanel("briefing")}><Icon name="file" size={16} />Mission briefing</button>
            </div>
            <div className="mt-5 max-w-xl border-l-2 border-ice/70 bg-black/35 px-4 py-3 entrance enter-4"><p className="font-tech text-[9px] tracking-[0.2em] text-ice">A WORD FROM KRISHNA</p><p className="mt-1 text-sm leading-relaxed text-steel">“{counsel.q}”</p><p className="mt-1 font-tech text-[9px] tracking-widest text-ice/80">{counsel.by}</p></div>
          </div>
          <div className="hero-edge" aria-hidden><i /><i /><i /></div>
        </section>

        <section className="dossier-area home-width" id="dossiers" aria-labelledby="dossiers-title">
          <div className="section-heading">
            <div><p className="eyebrow"><span className="mini-rule" />CAMPAIGN INTELLIGENCE</p><h2 id="dossiers-title">Subject dossiers</h2><p className="dossier-grouping-intro"><Icon name="layers" size={12} />40 days. Eight subjects. Every main learning objective has its own quest.</p></div>
            <span className="section-meta"><Icon name="layers" size={15} />{number(visibleSubjects.length)} ACTIVE SUBJECTS</span>
          </div>
          <div className="dossier-grid">
            {visibleSubjects.map((subject, i) => {
              const total = d.sector[subject.id].reduce((a, v) => a + v.total, 0);
              const done = d.sector[subject.id].reduce((a, v) => a + v.done, 0);
              return <button key={subject.id} className="dossier-button" onClick={() => onStart(save.day, subject.id)} aria-label={`Open ${subject.name} dossier`} style={{ "--sector-color": subject.hue, "--entry-delay": `${85 + i * 45}ms` } as CSSProperties}>
                <div className="dossier-top"><span><i />SECTOR {number(i + 1)}</span><Icon name="diagonal" size={14} /></div>
                <div className={`specimen-art specimen-${subject.id}`}><div className="specimen-grid"/><img src={art[subject.id]} alt="" /></div>
                <div className="dossier-copy"><p className="dossier-code">{subject.code}</p><h3>{subject.name}</h3><p className="dossier-scope">{scope[subject.id]}</p></div>
                <span className="dossier-track"><span style={{ width: `${done / total * 100}%` }} /></span>
              </button>;
            })}
          </div>
        </section>

        <section className="operation-timeline home-width" aria-label="Campaign timeline">
          <div className="timeline-heading"><div><Icon name="calendar" size={18} /><h2>Operation timeline</h2></div><span>{number(d.secured.filter(Boolean).length)} / {NIGHTS} DAYS SECURED</span></div>
          <div className="timeline-dates">{Array.from({ length: NIGHTS }, (_, i) => <button key={i} className={`${save.day === i + 1 ? "timeline-active" : ""} ${d.secured[i] ? "timeline-cleared" : ""}`} onClick={() => onStart(i + 1)} aria-label={`Open day ${i + 1}, ${dateOf(i + 1).toLocaleDateString("en-GB", { day: "numeric", month: "long" })}`}>
            <span>N{number(i + 1)}</span><strong>{dateOf(i + 1).getDate()}</strong><small>{dateOf(i + 1).toLocaleDateString("en-GB", { month: "short" }).toUpperCase()}</small>
          </button>)}</div>
        </section>
      </main>
      <footer className="home-footer"><div className="home-width"><span><Icon name="shield" size={14} />JARVIS LOCAL-FIRST COMMAND SYSTEM</span><button onClick={() => onPanel("install")}><Icon name="phone" size={14} />Home screen setup<Icon name="diagonal" size={12} /></button></div></footer>
    </div>
  );
}