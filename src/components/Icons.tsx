import type { CSSProperties } from "react";

const paths = {
  arrow: "M4 12h15m-6-6 6 6-6 6",
  diagonal: "M6 18 18 6M6 6h12v12",
  calendar: "M4 6h16v15H4zM8 3v6m8-6v6M4 11h16",
  volume: "M3 9h4l5-4v14l-5-4H3zM16 9a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12",
  mute: "M3 9h4l5-4v14l-5-4H3zM16 9l5 6m0-6-5 6",
  bars: "M4 18v-3m5 3v-6m5 6V8m5 10V4",
  file: "M5 3h10l4 4v14H5zM14 3v5h5M8 12h8m-8 4h6",
  layers: "M12 3 2 8l10 5 10-5zM2 12l10 5 10-5M2 16l10 5 10-5",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 6v6l4 2",
  shield: "m12 2 8 3v6c0 5-3 8-8 11-5-3-8-6-8-11V5zM8.5 11.5l2.5 2.5 4.5-5",
  trophy: "M7 3h10v5a5 5 0 0 1-10 0zM7 5H3v2a4 4 0 0 0 5 4m9-6h4v2a4 4 0 0 1-5 4m-4 2v6m-5 2h10m-8-2h6",
  play: "m7 4 13 8-13 8z",
  close: "M5 5l14 14M19 5 5 19",
  down: "m6 9 6 6 6-6",
  check: "m4 12 5 5L20 6",
  book: "M12 6c-3-3-7-3-10-2v15c4-1 7-1 10 2m0-15c3-3 7-3 10-2v15c-4-1-7-1-10 2z",
  phone: "M7 2h10c1 0 2 1 2 2v16c0 1-1 2-2 2H7c-1 0-2-1-2-2V4c0-1 1-2 2-2zM10 18h4",
  download: "M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",
  target: "M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 1v5m0 12v5M1 12h5m12 0h5",
  menu: "M3 6h18M3 12h18M3 18h18",
  edit: "M4 20l1-6L16 3l5 5L10 19zM13 6l5 5",
  trash: "M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7",
  plus: "M12 4v16M4 12h16",
  brain: "M11 5C7 0 3 6 5 9c-4 3-2 8 1 8 0 5 5 5 5 1zm2 0c4-5 8 1 6 4 4 3 2 8-1 8 0 5-5 5-5 1z",
  bolt: "m14 2-11 12h8l-1 8L21 9h-8z",
  cloud: "M20 16.2A4.5 4.5 0 0 0 18 7.5a6 6 0 0 0-11.4 1.8A4 4 0 0 0 7 17h12",
  refresh: "M20 7v5h-5M4 17v-5h5m-4-2a7 7 0 0 1 12-3l3 3M4 12l3 3a7 7 0 0 0 12-3",
} as const;
export function Icon({ name, size = 18, className = "", style }: { name: keyof typeof paths; size?: number; className?: string; style?: CSSProperties }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill={name === "play" ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.65} strokeLinecap="round" strokeLinejoin="round" className={className} style={style} aria-hidden="true"><path d={paths[name]} /></svg>;
}