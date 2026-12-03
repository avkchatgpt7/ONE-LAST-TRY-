let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let muted = false;

export function setMuted(m: boolean) { muted = m; if (master) master.gain.value = m ? 0 : 1; }
export function audioInit() {
  try {
    if (!ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : 1;
      master.connect(ctx.destination);
    }
    if (ctx.state === "suspended") void ctx.resume();
  } catch { /* audio unavailable */ }
}

function tone(freq: number, t0: number, dur: number, type: OscillatorType, vol: number, slide = 0) {
  if (!ctx || !master) return;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  const start = ctx.currentTime + t0;
  o.frequency.setValueAtTime(freq, start);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), start + dur);
  g.gain.setValueAtTime(0.0001, start);
  g.gain.exponentialRampToValueAtTime(vol, start + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  o.connect(g); g.connect(master);
  o.start(start); o.stop(start + dur + 0.05);
}

export type Sfx = "tap" | "on" | "off" | "sector" | "night" | "badge" | "tick" | "levelup";
export function sfx(kind: Sfx) {
  if (!ctx || muted) return;
  switch (kind) {
    case "tap": tone(660, 0, 0.06, "square", 0.03); break;
    case "on": tone(520, 0, 0.07, "square", 0.05); tone(780, 0.05, 0.09, "square", 0.05); tone(1040, 0.1, 0.12, "triangle", 0.06); break;
    case "off": tone(420, 0, 0.08, "square", 0.035, -160); break;
    case "sector": [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.07, 0.16, "triangle", 0.07)); tone(130, 0, 0.4, "sawtooth", 0.03); break;
    case "night":
      tone(65, 0, 1.1, "sawtooth", 0.05);
      [392, 523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, 0.12 + i * 0.09, 0.28, "triangle", 0.07));
      break;
    case "badge": tone(880, 0, 0.12, "triangle", 0.07); tone(1320, 0.09, 0.22, "triangle", 0.07); break;
    case "tick": tone(980, 0, 0.035, "square", 0.02); break;
    case "levelup": [440, 554, 659, 880].forEach((f, i) => tone(f, i * 0.08, 0.2, "square", 0.05)); break;
  }
}
