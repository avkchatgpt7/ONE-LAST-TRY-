import type { CSSProperties } from "react";
import { Bat } from "./Art";
import { Icon } from "./Icons";
import { dateOf, NIGHTS, SUBJECTS } from "../data";
import type { Derived, Save } from "../game/logic";
import watch from "../assets/gotham-watch.webp";
import brain from "../assets/neuro.webp";
import skeleton from "../assets/anat.webp";
import bacteria from "../assets/micro.webp";
import book from "../assets/bg.webp";
import heart from "../assets/organs.webp";

const art = [skeleton, book, heart, bacteria, brain, book];
const scope = ["Anatomy theory / practicals / pins", "Bulgarian grammar / vocabulary / speaking", "Internal organs / dissection / histology slides", "Microbiology theory / lab practicals", "Neuroanatomy theory / pathways / pins", "Social Medicine / MCQs / calculations"];
export type HomePanel = "map" | "records" | "briefing" | "install";
type Props = { save: Save; d: Derived; onStart: (day?: number, sid?: string) => void; onPanel: (panel: HomePanel) => void; onMute: () => void };

export default function Boot({ save, d, onStart, onPanel, onMute }: Props) {
  const number = (n: number) => String(n).padStart(2, "0");
  const resume = d.doneCount > 0 || save.vigil > 0;
  return (
    <div className="command-home">
      <header className="home-header">
        <div className="home-width header-row">
          <a className="wayne-lockup" href="#overview" aria-label="Wayne Enterprises, command center">
            <Bat className="wayne-bat" />
            <span className="wayne-wordmark">WAYNE<span>ENTERPRISES</span></span>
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
        <section className="campaign-hero" aria-label="Gotham Protocol campaign">
          <img className="hero-art" src={watch} alt="The Dark Knight on a rooftop overlooking the moonlit Gotham skyline." fetchPriority="high" />
          <div className="hero-shade" />
          <div className="hero-content home-width">
            <div className="hero-kicker entrance enter-1"><span className="signal-stripes"><i /><i /><i /></span> APPLIED SCIENCES DIVISION <span className="kicker-slash">/</span> PART 01</div>
            <h1 className="entrance enter-2"><span>GOTHAM</span><strong>PROTOCOL</strong></h1>
            <p className="hero-copy entrance enter-3">Eighteen levels. Six subjects. One mission.</p>
            <div className="mission-dates entrance enter-3"><Icon name="calendar" size={15} /><time dateTime="2026-12-14">14 DEC</time><span className="date-rule" /><time dateTime="2026-12-30">30 DEC 2026</time></div>
            <div className="hero-actions entrance enter-4">
              <button className="deploy-button" onClick={() => onStart()}><Icon name="play" size={14} /><span>{resume ? "Resume" : "Initiate"} level {number(save.day)}</span><Icon className="deploy-arrow" name="arrow" size={17} /></button>
              <button className="brief-button" onClick={() => onPanel("briefing")}><Icon name="file" size={16} />Mission briefing</button>
            </div>
          </div>
          <div className="hero-edge" aria-hidden><i /><i /><i /></div>
        </section>

        <section className="dossier-area home-width" id="dossiers" aria-labelledby="dossiers-title">
          <div className="section-heading">
            <div><p className="eyebrow"><span className="mini-rule" />CAMPAIGN INTELLIGENCE</p><h2 id="dossiers-title">Subject dossiers</h2><p className="dossier-grouping-intro"><Icon name="layers" size={12} />18 levels. Six subjects. Every assigned task has its own quest.</p></div>
            <span className="section-meta"><Icon name="layers" size={15} />06 SECTORS</span>
          </div>
          <div className="dossier-grid">
            {SUBJECTS.map((subject, i) => {
              const total = d.sector[subject.id].reduce((a, v) => a + v.total, 0);
              const done = d.sector[subject.id].reduce((a, v) => a + v.done, 0);
              return <button key={subject.id} className="dossier-button" onClick={() => onStart(save.day, subject.id)} aria-label={`Open ${subject.name} dossier`} style={{ "--sector-color": subject.hue, "--entry-delay": `${85 + i * 45}ms` } as CSSProperties}>
                <div className="dossier-top"><span><i />SECTOR {number(i + 1)}</span><Icon name="diagonal" size={14} /></div>
                <div className={`specimen-art specimen-${subject.id}`}><div className="specimen-grid"/><img src={art[i]} alt="" /></div>
                <div className="dossier-copy"><p className="dossier-code">{subject.code}</p><h3>{subject.name}</h3><p className="dossier-scope">{scope[i]}</p></div>
                <span className="dossier-track"><span style={{ width: `${done / total * 100}%` }} /></span>
              </button>;
            })}
          </div>
        </section>

        <section className="operation-timeline home-width" aria-label="Campaign timeline">
          <div className="timeline-heading"><div><Icon name="calendar" size={18} /><h2>Operation timeline</h2></div><span>{number(d.secured.filter(Boolean).length)} / {NIGHTS} LEVELS SECURED</span></div>
          <div className="timeline-dates">{Array.from({ length: NIGHTS }, (_, i) => <button key={i} className={`${save.day === i + 1 ? "timeline-active" : ""} ${d.secured[i] ? "timeline-cleared" : ""}`} onClick={() => onStart(i + 1)} aria-label={`Open level ${i + 1}, ${dateOf(i + 1).toLocaleDateString("en-GB", { day: "numeric", month: "long" })}`}>
            <span>N{number(i + 1)}</span><strong>{dateOf(i + 1).getDate()}</strong><small>{dateOf(i + 1).toLocaleDateString("en-GB", { month: "short" }).toUpperCase()}</small>
          </button>)}</div>
        </section>
      </main>
      <footer className="home-footer"><div className="home-width"><span><Icon name="shield" size={14} />LOCAL-FIRST BATCOMPUTER</span><button onClick={() => onPanel("install")}><Icon name="phone" size={14} />Home screen setup<Icon name="diagonal" size={12} /></button></div></footer>
    </div>
  );
}