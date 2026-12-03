type Burst = { x: number; y: number; hue: string; n: number; spread?: number };
type Listener = (b: Burst) => void;
const listeners = new Set<Listener>();

export function onBurst(fn: Listener) { listeners.add(fn); return () => { listeners.delete(fn); }; }
export function burst(x: number, y: number, hue = "#2F9DFF", n = 18, spread = 1) {
  for (const fn of listeners) fn({ x, y, hue, n, spread });
}
export function bigBurst(hue = "#2F9DFF") {
  const w = window.innerWidth, h = window.innerHeight;
  burst(w / 2, h * 0.42, hue, 90, 2.2);
  burst(w * 0.25, h * 0.6, "#6FD8FF", 40, 1.6);
  burst(w * 0.75, h * 0.6, "#C7D3E4", 40, 1.6);
}
export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
