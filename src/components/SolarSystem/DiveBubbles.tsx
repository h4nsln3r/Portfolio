import { useEffect, useRef } from "react";
import { OCEAN_DIVE_SECONDS } from "./system";
import { makeBubbleSprite, smoothstep } from "./bubbleSprite";

type DiveBubblesProps = {
  /** True once the camera has broken through and the water page is showing. */
  surfaced: boolean;
};

type Bubble = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  grow: number;
  wobble: number;
  alpha: number;
};

const FADE_OUT = 1.8;
const MAX_BUBBLES = 420;

/** Rushing bubbles and a water tint that build up as the camera plunges into the ocean planet. */
const DiveBubbles = ({ surfaced }: DiveBubblesProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const surfacedAt = useRef<number | null>(null);
  const surfacedRef = useRef(surfaced);
  surfacedRef.current = surfaced;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const sprite = makeBubbleSprite();
    const bubbles: Bubble[] = [];
    const start = performance.now();
    let last = start;
    let spawnDebt = 0;
    let raf = 0;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const spawn = (w: number, h: number, rushing: boolean) => {
      if (bubbles.length >= MAX_BUBBLES) return;
      if (rushing && Math.random() < 0.7) {
        // Fly-through bubbles: start near the middle and stream outwards as if passed at speed.
        const angle = Math.random() * Math.PI * 2;
        const r = Math.random() * Math.min(w, h) * 0.12;
        const speed = 0.9 + Math.random() * 1.6;
        bubbles.push({
          x: w / 2 + Math.cos(angle) * r,
          y: h / 2 + Math.sin(angle) * r,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.25,
          size: (1 + Math.random() * 3) * dpr,
          grow: 1.6 + Math.random() * 1.8,
          wobble: Math.random() * Math.PI * 2,
          alpha: 0.55 + Math.random() * 0.45,
        });
        return;
      }
      bubbles.push({
        x: Math.random() * w,
        y: h + 30 * dpr,
        vx: 0,
        vy: -(0.5 + Math.random() * 0.9),
        size: (2 + Math.pow(Math.random(), 2) * 16) * dpr,
        grow: 0,
        wobble: Math.random() * Math.PI * 2,
        alpha: 0.4 + Math.random() * 0.5,
      });
    };

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 1 / 20);
      last = now;
      const t = (now - start) / 1000;
      const { width: w, height: h } = canvas;

      if (surfacedRef.current && surfacedAt.current === null) surfacedAt.current = t;
      const sinceSurface = surfacedAt.current === null ? 0 : t - surfacedAt.current;
      const build = smoothstep(OCEAN_DIVE_SECONDS * 0.5, OCEAN_DIVE_SECONDS * 0.98, t);
      const fade = surfacedAt.current === null ? 1 : 1 - smoothstep(0, FADE_OUT, sinceSurface);
      const intensity = Math.max(build, surfacedAt.current === null ? 0 : 1) * fade;

      ctx.clearRect(0, 0, w, h);
      if (fade <= 0.001) {
        canvas.style.opacity = "0";
        return;
      }

      const tint = Math.pow(intensity, 1.5);
      if (tint > 0.002) {
        const wash = ctx.createRadialGradient(w / 2, h * 0.45, 0, w / 2, h / 2, Math.max(w, h) * 0.75);
        wash.addColorStop(0, `rgba(120, 225, 245, ${0.55 * tint})`);
        wash.addColorStop(0.55, `rgba(40, 160, 210, ${0.78 * tint})`);
        wash.addColorStop(1, `rgba(8, 70, 120, ${0.92 * tint})`);
        ctx.fillStyle = wash;
        ctx.fillRect(0, 0, w, h);
      }

      // Ripple rings as the surface breaks.
      [0.8, 0.9].forEach((at) => {
        const age = t - OCEAN_DIVE_SECONDS * at;
        if (age < 0 || age > 0.9) return;
        const p = age / 0.9;
        const radius = p * Math.max(w, h) * 0.8;
        ctx.strokeStyle = `rgba(220, 252, 255, ${(1 - p) * (1 - p) * 0.3 * fade})`;
        ctx.lineWidth = (6 - p * 5) * dpr;
        ctx.beginPath();
        ctx.ellipse(w / 2, h / 2, radius, radius * 0.62, 0, 0, Math.PI * 2);
        ctx.stroke();
      });

      const rushing = surfacedAt.current === null;
      const rate = rushing ? build * 320 : (1 - smoothstep(0, 0.9, sinceSurface)) * 90;
      spawnDebt += rate * dt;
      while (spawnDebt >= 1) {
        spawn(w, h, rushing);
        spawnDebt -= 1;
      }

      const step = dt * 60;
      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        b.wobble += dt * 6;
        if (b.grow > 0) {
          const accel = 1 + b.grow * dt;
          b.vx *= accel;
          b.vy *= accel;
          b.size *= 1 + b.grow * 0.55 * dt;
        } else {
          b.vy *= 1 + 0.6 * dt;
        }
        b.x += (b.vx + Math.sin(b.wobble) * 0.35) * step * dpr;
        b.y += b.vy * step * dpr;

        const off = b.size + 40;
        if (b.y < -off || b.x < -off || b.x > w + off || b.y > h + off * 2) {
          bubbles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = b.alpha * fade;
        const s = b.size * 2;
        ctx.drawImage(sprite, b.x - b.size, b.y - b.size, s, s);
      }
      ctx.globalAlpha = 1;

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="dive-bubbles" aria-hidden />;
};

export default DiveBubbles;
