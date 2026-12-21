import type { ReactNode } from "react";


export function ArcReactor({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
    <circle cx="32" cy="32" r="27" stroke="currentColor" strokeWidth="2.2" opacity=".55"/>
    <circle cx="32" cy="32" r="20" stroke="#D9A441" strokeWidth="2"/>
    <circle cx="32" cy="32" r="13" stroke="currentColor" strokeWidth="2.5"/>
    <path d="M32 6v10M32 48v10M6 32h10M48 32h10M13.6 13.6l7.1 7.1m22.6 22.6 7.1 7.1m0-36.8-7.1 7.1M20.7 43.3l-7.1 7.1" stroke="#D9A441" strokeWidth="2"/>
    <path d="m32 20 4 8 8 4-8 4-4 8-4-8-8-4 8-4z" fill="currentColor"/>
  </svg>;
}

export const BAT_PATH =
  "M1 12 22 15 36 11 42 20 46 20 47 8 50 14 53 8 54 20 58 20 64 11 78 15 99 12 88 27 Q79 22 74 33 Q63 27 58 40 Q53 37 50 51 Q47 37 42 40 Q37 27 26 33 Q21 22 12 27 Z";

export function Bat({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 100 60" className={className} aria-hidden={title ? undefined : true} role={title ? "img" : undefined}>
      {title ? <title>{title}</title> : null}
      <path d={BAT_PATH} fill="currentColor" />
    </svg>
  );
}

export function Ring({
  pct, size = 44, stroke = 4, color = "#2F9DFF", children,
}: { pct: number; size?: number; stroke?: number; color?: string; children?: ReactNode }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(84,156,255,0.14)" strokeWidth={stroke} />
        <circle
          cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke}
          strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - Math.min(1, Math.max(0, pct)))}
          style={{ transition: "stroke-dashoffset 0.5s cubic-bezier(0.2,0.9,0.3,1)", filter: `drop-shadow(0 0 4px ${color}66)` }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  );
}

const FAR = "M0 220 V150 h34 v-38 h6 v-14 h8 v14 h6 v38 h30 v-58 h44 v58 h20 v-84 h8 v-16 h10 v16 h8 v84 h36 v-46 h40 v46 h26 v-110 h10 v-18 h6 v-10 h8 v10 h6 v18 h10 v110 h30 v-64 h46 v64 h22 v-96 h44 v96 h28 v-52 h38 v52 h24 v-128 h8 v-14 h10 v14 h8 v128 h34 v-70 h42 v70 h26 v-44 h40 v44 h22 v-92 h44 v92 h30 v-60 h38 v60 h26 v-120 h8 v-16 h10 v16 h8 v120 h32 v-50 h44 v50 h24 v-76 h40 v76 h28 v-40 h36 v40 h30 V220 Z";
const NEAR = "M0 220 V186 h60 v-30 h44 v30 h36 v-56 h10 v-12 h12 v12 h10 v56 h56 v-38 h50 v38 h40 v-74 h48 v74 h46 v-28 h54 v28 h36 v-60 h10 v-14 h12 v14 h10 v60 h60 v-42 h52 v42 h44 v-70 h50 v70 h48 v-32 h56 v32 h40 v-52 h48 v52 h58 v-26 h50 v26 h44 v-64 h10 v-12 h12 v12 h10 v64 h58 V220 Z";

export function Atmosphere() {
  return (
    <>
      <div className="fixed inset-0 z-0 pointer-events-none" style={{
        background: "radial-gradient(ellipse 90% 55% at 50% -8%, rgba(25,65,98,0.52), transparent 62%), radial-gradient(ellipse 60% 40% at 82% 108%, rgba(67,35,32,0.42), transparent 70%), linear-gradient(180deg, #060b16 0%, #04070d 45%, #030509 100%)",
      }} />
      <div className="beam" />
      <div className="rain" />
      <div className="rain r2" />
      <svg viewBox="0 0 1200 220" preserveAspectRatio="xMidYMax slice" aria-hidden
        className="fixed bottom-0 left-0 w-full h-[24vh] z-[1] pointer-events-none opacity-80">
        <path d={FAR} fill="#081120" />
        <g fill="#2F9DFF" opacity="0.22">
          <rect x="150" y="120" width="3" height="4" /><rect x="160" y="132" width="3" height="4" />
          <rect x="310" y="90" width="3" height="4" /><rect x="318" y="104" width="3" height="4" />
          <rect x="520" y="112" width="3" height="4" /><rect x="700" y="80" width="3" height="4" />
          <rect x="712" y="96" width="3" height="4" /><rect x="905" y="100" width="3" height="4" />
          <rect x="1050" y="118" width="3" height="4" /><rect x="1120" y="90" width="3" height="4" />
        </g>
        <path d={NEAR} fill="#030509" />
      </svg>
      <div className="grain" />
      <div className="vignette" />
    </>
  );
}

export function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 12.5 L9.5 18 L20 6.5" />
    </svg>
  );
}

export function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
      <path d="M6 9 L12 15 L18 9" />
    </svg>
  );
}
