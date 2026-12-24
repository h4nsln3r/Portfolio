import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { FaArrowUp } from "react-icons/fa";
import type { CelestialBody } from "./bodies";
import { useLang, type Lang } from "../../i18n/language";
import { makeBubbleSprite, smoothstep } from "./bubbleSprite";
import { createSwimmers } from "./swimming";
import {
  Anglerfish,
  BigFish,
  Clownfish,
  Jelly,
  Octopus,
  Pufferfish,
  School,
  Seafloor,
  Seahorse,
  SmallFish,
  Swimmer,
  Turtle,
  Whale,
} from "./SeaCreatures";

type WaterWorldProps = {
  body: CelestialBody;
  closing: boolean;
  onClose: () => void;
};

const copy: Record<Lang, { up: string }> = {
  sv: { up: "Upp till ytan" },
  en: { up: "Up to the surface" },
};

/** Water colour by depth (0 = surface, 1 = sea floor). */
const DEPTH_PALETTE: [number, number, number, number][] = [
  [0, 70, 196, 224],
  [0.12, 22, 140, 190],
  [0.28, 10, 86, 138],
  [0.48, 6, 46, 88],
  [0.68, 3, 20, 44],
  [0.86, 1, 8, 20],
  [1, 0, 2, 7],
];

const depthColor = (depth: number) => {
  const d = Math.min(1, Math.max(0, depth));
  let i = 1;
  while (i < DEPTH_PALETTE.length - 1 && DEPTH_PALETTE[i][0] < d) i++;
  const [p0, r0, g0, b0] = DEPTH_PALETTE[i - 1];
  const [p1, r1, g1, b1] = DEPTH_PALETTE[i];
  const t = (d - p0) / (p1 - p0 || 1);
  return `rgb(${Math.round(r0 + (r1 - r0) * t)}, ${Math.round(g0 + (g1 - g0) * t)}, ${Math.round(b0 + (b1 - b0) * t)})`;
};

const WaterWorld = ({ closing, onClose }: WaterWorldProps) => {
  const t = copy[useLang().lang];
  const rootRef = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const columnRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    closeButton.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (closing) lenisRef.current?.stop();
  }, [closing]);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const scroller = scrollRef.current;
    const column = columnRef.current;
    const ctx = canvas?.getContext("2d");
    if (!root || !canvas || !scroller || !column || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) {
      lenisRef.current = new Lenis({
        wrapper: scroller,
        content: column,
        duration: 1.3,
        easing: (x) => Math.min(1, 1.001 - Math.pow(2, -10 * x)),
        smoothWheel: true,
      });
    }

    const swim = createSwimmers(column);
    swim(0, 0);

    const sprite = makeBubbleSprite();
    let dpr = 1;
    let raf = 0;
    let lastDepth = -1;
    const start = performance.now();

    const bubbles = Array.from({ length: 42 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 2 + Math.pow(Math.random(), 2) * 9,
      speed: 0.04 + Math.random() * 0.08,
      sway: Math.random() * Math.PI * 2,
    }));
    const snow = Array.from({ length: 150 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.6,
      parallax: 0.25 + Math.random() * 0.75,
      drift: Math.random() * Math.PI * 2,
    }));
    const sparks = Array.from({ length: 60 }, () => ({
      x: Math.random(),
      y: Math.random(),
      phase: Math.random() * Math.PI * 2,
      speed: 0.6 + Math.random() * 1.4,
      hue: Math.random() < 0.6 ? "120, 240, 255" : Math.random() < 0.5 ? "150, 255, 170" : "190, 150, 255",
      parallax: 0.3 + Math.random() * 0.6,
    }));

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    let last = start;
    const draw = (now: number) => {
      lenisRef.current?.raf(now);
      const dt = Math.min((now - last) / 1000, 1 / 20);
      last = now;
      const time = (now - start) / 1000;
      if (!reduced) swim(time, dt);
      const { width: w, height: h } = canvas;
      const scrollTop = scroller.scrollTop;
      const max = Math.max(1, scroller.scrollHeight - scroller.clientHeight);
      const depth = Math.min(1, scrollTop / max);
      const viewSpan = scroller.clientHeight / scroller.scrollHeight;

      if (Math.abs(depth - lastDepth) > 0.001) {
        root.style.setProperty("--depth", depth.toFixed(3));
        lastDepth = depth;
      }

      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, depthColor(depth - viewSpan * 0.3));
      sky.addColorStop(1, depthColor(depth + viewSpan * 0.9));
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Sunlit surface, scrolled away with the page.
      const surfaceY = -scrollTop * dpr;
      if (surfaceY > -h) {
        const glow = ctx.createLinearGradient(0, surfaceY, 0, surfaceY + h * 0.45);
        glow.addColorStop(0, "rgba(220, 255, 255, 0.55)");
        glow.addColorStop(1, "rgba(220, 255, 255, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, surfaceY, w, h * 0.45);
        ctx.lineWidth = 2 * dpr;
        for (let i = 0; i < 3; i++) {
          ctx.strokeStyle = `rgba(230, 255, 255, ${0.28 - i * 0.07})`;
          ctx.beginPath();
          for (let x = 0; x <= w; x += 16 * dpr) {
            const y =
              surfaceY +
              (14 + i * 22) * dpr +
              Math.sin(x * 0.006 / dpr + time * (1.1 + i * 0.3) + i) * 6 * dpr +
              Math.sin(x * 0.017 / dpr - time * 0.8) * 3 * dpr;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
      }

      const rays = 1 - smoothstep(0, 0.32, depth);
      if (rays > 0.01) {
        const cx = w * 0.5;
        const rayTop = surfaceY * 0.35;
        for (let i = 0; i < 8; i++) {
          const angle = -0.62 + i * 0.17 + Math.sin(time * 0.45 + i * 1.7) * 0.05;
          const spread = 0.05 + (i % 3) * 0.02;
          const grad = ctx.createLinearGradient(cx, rayTop, cx + Math.sin(angle) * w, rayTop + h * 1.2);
          grad.addColorStop(0, `rgba(170, 245, 255, ${0.2 * rays})`);
          grad.addColorStop(0.6, `rgba(60, 170, 230, ${0.06 * rays})`);
          grad.addColorStop(1, "rgba(0, 30, 60, 0)");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(cx + Math.sin(angle - spread) * 60 * dpr, rayTop);
          ctx.lineTo(cx + Math.sin(angle + spread) * 60 * dpr, rayTop);
          ctx.lineTo(cx + Math.sin(angle + spread) * w * 0.8, rayTop + h * 1.2);
          ctx.lineTo(cx + Math.sin(angle - spread) * w * 0.8, rayTop + h * 1.2);
          ctx.closePath();
          ctx.fill();
        }
      }

      // Drifting particles move against the scroll, which sells the descent.
      const snowAlpha = 0.18 + depth * 0.45;
      ctx.fillStyle = "rgb(200, 235, 255)";
      snow.forEach((p) => {
        p.drift += dt * 0.4;
        p.y += dt * 0.004;
        const x = ((p.x + Math.sin(p.drift) * 0.01) % 1) * w;
        const y = ((((p.y * h - scrollTop * dpr * p.parallax) % h) + h) % h);
        ctx.globalAlpha = snowAlpha * p.parallax;
        ctx.fillRect(x, y, p.r * dpr, p.r * dpr);
      });

      const sparkle = smoothstep(0.62, 0.9, depth);
      if (sparkle > 0.01) {
        sparks.forEach((s) => {
          const blink = Math.pow(Math.max(0, Math.sin(time * s.speed + s.phase)), 6);
          if (blink < 0.02) return;
          const x = s.x * w;
          const y = ((((s.y * h - scrollTop * dpr * s.parallax) % h) + h) % h);
          const r = (6 + blink * 8) * dpr;
          const g = ctx.createRadialGradient(x, y, 0, x, y, r);
          g.addColorStop(0, `rgba(${s.hue}, ${0.9 * blink * sparkle})`);
          g.addColorStop(1, `rgba(${s.hue}, 0)`);
          ctx.globalAlpha = 1;
          ctx.fillStyle = g;
          ctx.fillRect(x - r, y - r, r * 2, r * 2);
        });
      }

      const bubbleAlpha = 0.85 - depth * 0.55;
      bubbles.forEach((b) => {
        b.y -= b.speed * dt;
        b.sway += dt * 1.4;
        if (b.y < -0.05) {
          b.y = 1.05;
          b.x = Math.random();
        }
        const size = b.r * dpr;
        const x = (b.x + Math.sin(b.sway) * 0.015) * w;
        const y = ((((b.y * h - scrollTop * dpr * 0.15) % (h + 40)) + h + 40) % (h + 40)) - 20;
        ctx.globalAlpha = bubbleAlpha;
        ctx.drawImage(sprite, x - size, y - size, size * 2, size * 2);
      });
      ctx.globalAlpha = 1;

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className={`water-world ${closing ? "is-closing" : ""}`}
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-label={t.up}
    >
      <canvas ref={canvasRef} className="water-world__canvas" aria-hidden />

      <div ref={scrollRef} className="water-world__scroll" style={{ overflowY: closing ? "hidden" : "auto" }}>
        <div ref={columnRef} className="water-world__column" aria-hidden>
          <Swimmer top={40} speed={0.07} width="clamp(9rem, 18vw, 15rem)">
            <School body="#ffd23f" fin="#ffab1f" belly="#fff3b0" />
          </Swimmer>
          <Swimmer top={110} speed={0.06} dir="left" width="clamp(6rem, 11vw, 9rem)">
            <Clownfish />
          </Swimmer>
          <Swimmer top={190} speed={0.045} width="clamp(8rem, 14vw, 12rem)">
            <BigFish />
          </Swimmer>
          <Swimmer top={250} speed={0.09} dir="left" width="clamp(2.6rem, 4vw, 3.4rem)">
            <SmallFish body="#ff8fb1" fin="#ff5c8a" belly="#ffe0ea" />
          </Swimmer>
          <Swimmer top={310} speed={0.055} width="clamp(7rem, 12vw, 10rem)">
            <School body="#ff8a4c" fin="#e0632a" belly="#ffd2b8" />
          </Swimmer>

          <Jelly top={380} left="12%" width="clamp(4.5rem, 8vw, 7rem)" edge="#ff7ad9" core="#ffe1f6" />
          <Pufferfish top={450} left="66%" />
          <Seahorse top={500} left="14%" />
          <Swimmer top={560} speed={0.025} width="clamp(10rem, 18vw, 16rem)">
            <Turtle />
          </Swimmer>
          <Jelly top={620} left="78%" width="clamp(3rem, 5vw, 4.5rem)" edge="#9d8bff" core="#e7e1ff" delay={-2} />
          <Jelly top={650} left="70%" width="clamp(2.4rem, 4vw, 3.5rem)" edge="#9d8bff" core="#e7e1ff" delay={-4} />

          <Octopus top={720} left="calc(50% - clamp(7rem, 12vw, 10rem))" />

          <Swimmer top={860} speed={0.022} dir="left" width="clamp(26rem, 70vw, 56rem)">
            <Whale />
          </Swimmer>

          <Swimmer top={980} speed={0.075} dir="left" width="clamp(9rem, 16vw, 13rem)">
            <School body="#8fb4cc" fin="#5f86a3" belly="#d7e9f5" />
          </Swimmer>
          <Jelly top={1060} left="18%" width="clamp(4rem, 7vw, 6rem)" edge="#3fd8ff" core="#b9f6ff" delay={-1} />
          <Jelly top={1120} left="80%" width="clamp(3rem, 5vw, 4.5rem)" edge="#3fd8ff" core="#b9f6ff" delay={-3} />

          <Swimmer top={1200} speed={0.03} width="clamp(10rem, 17vw, 15rem)">
            <Anglerfish />
          </Swimmer>
          <Swimmer top={1280} speed={0.06} dir="left" width="clamp(8rem, 14vw, 11rem)">
            <School body="#1a2740" fin="#111a2c" belly="#24375a" glow="#7df9ff" />
          </Swimmer>
          <Jelly top={1340} left="62%" width="clamp(3.5rem, 6vw, 5rem)" edge="#b15cff" core="#f0c8ff" delay={-2.5} />

          <Seafloor />
        </div>
      </div>

      <div className="water-world__vignette" aria-hidden />

      <button
        ref={closeButton}
        className="water-world__back"
        onClick={onClose}
        aria-label={t.up}
        title={t.up}
      >
        <FaArrowUp aria-hidden />
      </button>
    </div>
  );
};

export default WaterWorld;
