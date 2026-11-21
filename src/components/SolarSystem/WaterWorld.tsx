import { useEffect, useRef } from "react";
import { FaArrowUp } from "react-icons/fa";
import type { CelestialBody } from "./bodies";
import { useLang, type Lang } from "../../i18n/language";

type WaterWorldProps = {
  body: CelestialBody;
  closing: boolean;
  onClose: () => void;
};

const copy: Record<
  Lang,
  {
    up: string;
    title: string;
    ingress: string;
    hint: string;
    depths: string;
    notes: { title: string; text: string }[];
  }
> = {
  sv: {
    up: "Upp till ytan",
    title: "Under ytan",
    ingress:
      "Här finns det som inte syns på CV:t först. Det som håller igång resten — musik, banor i skogen och grejer som byggs när det är tyst.",
    hint: "Scrolla ner för att dyka djupare",
    depths:
      "Ju längre ner man kommer, desto tystare blir det. Det är där idéerna får plats att växa utan brådska.",
    notes: [
      {
        title: "Musik under ytan",
        text: "Två band i Malmö. Scener, övningsrum och låtar som växer fram när ingen tittar.",
      },
      {
        title: "Discgolf i skogen",
        text: "Banor, rundor och siffror. En plats där fokus blir tyst och konkret.",
      },
      {
        title: "Bygga på natten",
        text: "Sidoprojekt som börjar som idéer och blir riktiga grejer när dagen är slut.",
      },
    ],
  },
  en: {
    up: "Up to the surface",
    title: "Beneath the surface",
    ingress:
      "This is what you don't see on the CV at first. The things that keep everything else going — music, courses in the forest and stuff built when it's quiet.",
    hint: "Scroll down to dive deeper",
    depths:
      "The deeper you go, the quieter it gets. That's where ideas get room to grow without hurry.",
    notes: [
      {
        title: "Music beneath the surface",
        text: "Two bands in Malmö. Stages, rehearsal rooms and songs that grow when nobody's looking.",
      },
      {
        title: "Disc golf in the forest",
        text: "Courses, rounds and numbers. A place where focus gets quiet and concrete.",
      },
      {
        title: "Building at night",
        text: "Side projects that start as ideas and become real things once the day is over.",
      },
    ],
  },
};

const WaterWorld = ({ body, closing, onClose }: WaterWorldProps) => {
  const t = copy[useLang().lang];
  const closeButton = useRef<HTMLButtonElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    closeButton.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;
    let raf = 0;
    const bubbles = Array.from({ length: 48 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.5 + Math.random() * 4.5,
      speed: 0.00035 + Math.random() * 0.0011,
      sway: Math.random() * Math.PI * 2,
    }));

    const resize = () => {
      canvas.width = canvas.clientWidth * devicePixelRatio;
      canvas.height = canvas.clientHeight * devicePixelRatio;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      frame += 1;
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      for (let i = 0; i < 7; i++) {
        const angle = -0.55 + i * 0.18 + Math.sin(frame * 0.008 + i) * 0.04;
        const spread = 0.08 + (i % 3) * 0.02;
        const grad = ctx.createLinearGradient(cx, 0, cx + Math.sin(angle) * width, height);
        grad.addColorStop(0, "rgba(90, 230, 255, 0.16)");
        grad.addColorStop(0.55, "rgba(30, 140, 220, 0.05)");
        grad.addColorStop(1, "rgba(0, 20, 40, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(cx + Math.sin(angle - spread) * 40, 0);
        ctx.lineTo(cx + Math.sin(angle + spread) * 40, 0);
        ctx.lineTo(cx + Math.sin(angle + spread) * width * 0.7, height);
        ctx.lineTo(cx + Math.sin(angle - spread) * width * 0.7, height);
        ctx.closePath();
        ctx.fill();
      }

      for (let i = 0; i < 5; i++) {
        const y = ((frame * 0.55 + i * 150) % (height + 120)) - 60;
        const band = ctx.createLinearGradient(0, y, 0, y + 80);
        band.addColorStop(0, "rgba(120, 255, 240, 0)");
        band.addColorStop(0.5, "rgba(120, 255, 240, 0.045)");
        band.addColorStop(1, "rgba(120, 255, 240, 0)");
        ctx.fillStyle = band;
        ctx.fillRect(0, y, width, 80);
      }

      bubbles.forEach((bubble) => {
        bubble.y -= bubble.speed;
        bubble.sway += 0.02;
        if (bubble.y < -0.05) {
          bubble.y = 1.05;
          bubble.x = Math.random();
        }
        const x = (bubble.x + Math.sin(bubble.sway) * 0.02) * width;
        const y = bubble.y * height;
        const r = bubble.r * devicePixelRatio;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(190, 255, 255, 0.5)";
        ctx.fillStyle = "rgba(150, 240, 255, 0.08)";
        ctx.fill();
        ctx.stroke();
      });

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div
      className={`water-world is-exploring ${closing ? "is-closing" : ""}`}
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-labelledby="water-world-title"
    >
      <button ref={closeButton} className="water-world__back" onClick={onClose}>
        <FaArrowUp aria-hidden /> {t.up}
      </button>

      <div className="water-world__scroll" style={{ overflowY: closing ? "hidden" : "auto" }}>
        <section className="water-world__under" data-underwater>
          <canvas ref={canvasRef} className="water-world__canvas" aria-hidden />
          <div className="water-world__haze" aria-hidden />
          <div className="water-world__surface-glow" aria-hidden />

          <div className="water-world__fish" aria-hidden>
            <svg viewBox="0 0 120 48" className="water-world__fish-svg">
              <ellipse cx="52" cy="24" rx="34" ry="14" fill="#3ec7d6" />
              <path d="M86 24 L112 10 L104 24 L112 38 Z" fill="#2aa8b8" />
              <path d="M30 12 L42 24 L30 36 Z" fill="#7dfff0" opacity="0.85" />
              <circle cx="34" cy="20" r="3.2" fill="#041828" />
              <circle cx="33.2" cy="19.4" r="1" fill="#e8fbff" />
              <path
                d="M44 30 Q52 36 64 32"
                fill="none"
                stroke="#1a6f7a"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="water-world__fish water-world__fish--two" aria-hidden>
            <svg viewBox="0 0 120 48" className="water-world__fish-svg">
              <ellipse cx="52" cy="24" rx="28" ry="11" fill="#7dfff0" />
              <path d="M80 24 L104 12 L96 24 L104 36 Z" fill="#4ad4c8" />
              <circle cx="36" cy="21" r="2.6" fill="#041828" />
            </svg>
          </div>

          <div className="water-world__content">
            <p className="water-world__kind">{body.kind}</p>
            <h2 id="water-world-title" className="water-world__title">
              {t.title}
            </h2>
            <p className="water-world__ingress">{t.ingress}</p>
            <p className="water-world__scroll-hint">{t.hint}</p>

            <ul className="water-world__notes">
              {t.notes.map((note, index) => (
                <li
                  key={note.title}
                  className="water-world__note"
                  style={{ animationDelay: `${0.2 + index * 0.15}s` }}
                >
                  <h3>{note.title}</h3>
                  <p>{note.text}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="water-world__depths">
            <p>{t.depths}</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default WaterWorld;
