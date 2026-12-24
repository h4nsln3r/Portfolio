import { useEffect, useRef } from "react";

type ParticleMode = "fireflies" | "snow" | "spores";

type Particle = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  phase: number;
  speed: number;
};

const CONFIG: Record<
  ParticleMode,
  { count: number; color: string; glow: boolean; size: [number, number]; fall: [number, number] }
> = {
  fireflies: { count: 46, color: "255, 222, 140", glow: true, size: [1.2, 2.6], fall: [-0.004, 0.004] },
  snow: { count: 140, color: "240, 250, 255", glow: false, size: [0.8, 2.8], fall: [0.02, 0.06] },
  spores: { count: 60, color: "255, 170, 220", glow: true, size: [0.8, 2.2], fall: [-0.025, -0.008] },
};

/** Ambient drifting particles drawn on a full-size canvas behind a planet scene. */
const ParticleField = ({ mode, className }: { mode: ParticleMode; className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const config = CONFIG[mode];
    const rand = (min: number, max: number) => min + Math.random() * (max - min);
    const particles: Particle[] = Array.from({ length: config.count }, () => ({
      x: Math.random(),
      y: mode === "fireflies" ? rand(0.45, 1) : Math.random(),
      r: rand(config.size[0], config.size[1]),
      vx: rand(-0.01, 0.01),
      vy: rand(config.fall[0], config.fall[1]),
      phase: Math.random() * Math.PI * 2,
      speed: rand(0.4, 1.4),
    }));

    let dpr = 1;
    let raf = 0;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    let last = performance.now();
    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 1 / 20);
      last = now;
      const time = now / 1000;
      const { width: w, height: h } = canvas;
      ctx.clearRect(0, 0, w, h);

      particles.forEach((p) => {
        p.phase += dt * p.speed;
        p.x += (p.vx + Math.sin(p.phase) * 0.012) * dt;
        p.y += p.vy * dt + (mode === "fireflies" ? Math.cos(p.phase * 0.8) * 0.01 * dt : 0);
        if (p.y > 1.05) p.y = -0.05;
        if (p.y < -0.05) p.y = mode === "fireflies" ? rand(0.5, 1) : 1.05;
        if (p.x > 1.05) p.x = -0.05;
        if (p.x < -0.05) p.x = 1.05;

        const flicker =
          mode === "snow" ? 0.8 : Math.pow(0.5 + 0.5 * Math.sin(time * p.speed * 2.2 + p.phase * 3), 2);
        const x = p.x * w;
        const y = p.y * h;
        const r = p.r * dpr;
        if (config.glow) {
          const g = ctx.createRadialGradient(x, y, 0, x, y, r * 6);
          g.addColorStop(0, `rgba(${config.color}, ${0.85 * flicker})`);
          g.addColorStop(0.25, `rgba(${config.color}, ${0.35 * flicker})`);
          g.addColorStop(1, `rgba(${config.color}, 0)`);
          ctx.fillStyle = g;
          ctx.fillRect(x - r * 6, y - r * 6, r * 12, r * 12);
        } else {
          ctx.fillStyle = `rgba(${config.color}, ${0.75 * flicker})`;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [mode]);

  return <canvas ref={canvasRef} className={`particle-field ${className ?? ""}`} aria-hidden />;
};

export default ParticleField;
