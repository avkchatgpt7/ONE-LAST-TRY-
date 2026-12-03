import { useEffect, useRef } from "react";
import { onBurst, prefersReducedMotion } from "../game/fx";

interface P {
  x: number; y: number; vx: number; vy: number; life: number; max: number;
  size: number; color: string; spin: number; rot: number;
}

export default function FXCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let parts: P[] = [];
    let raf = 0;
    let running = false;
    const dpr = Math.min(2, window.devicePixelRatio || 1);

    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };
    resize();
    window.addEventListener("resize", resize);

    const loop = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.globalCompositeOperation = "lighter";
      parts = parts.filter(p => p.life < p.max);
      for (const p of parts) {
        p.life++;
        p.x += p.vx; p.y += p.vy;
        p.vy += 0.16; p.vx *= 0.985; p.vy *= 0.985;
        p.rot += p.spin;
        const t = 1 - p.life / p.max;
        ctx.globalAlpha = Math.max(0, t) * 0.95;
        ctx.fillStyle = p.color;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillRect(-p.size / 2, -p.size / 6, p.size, p.size / 3);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      if (parts.length > 0) raf = requestAnimationFrame(loop);
      else { running = false; ctx.clearRect(0, 0, window.innerWidth, window.innerHeight); }
    };

    const off = onBurst(({ x, y, hue, n, spread = 1 }) => {
      if (prefersReducedMotion()) return;
      const colors = [hue, "#6FD8FF", "#C7D3E4", "#FFFFFF"];
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = (1.5 + Math.random() * 5.5) * spread;
        parts.push({
          x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 2.2 * spread,
          life: 0, max: 34 + Math.random() * 30,
          size: 3 + Math.random() * 6, color: colors[Math.floor(Math.random() * colors.length)],
          spin: (Math.random() - 0.5) * 0.4, rot: Math.random() * Math.PI,
        });
      }
      if (parts.length > 600) parts = parts.slice(-600);
      if (!running) { running = true; raf = requestAnimationFrame(loop); }
    });

    return () => { off(); cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={ref} className="fixed inset-0 z-[60] pointer-events-none" aria-hidden />;
}
