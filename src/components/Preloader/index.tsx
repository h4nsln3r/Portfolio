import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { isReady, markReady, onReadyChange } from "./loading";
import { useLang, type Lang } from "../../i18n/language";
import "./preloader.scss";

const MIN_DURATION = 1800;
const MAX_DURATION = 15000;
const EXIT_DURATION = 1300;

const copy: Record<
  Lang,
  {
    welcome: string;
    role: string;
    loaded: string;
    loading: (percent: number) => string;
    statuses: { from: number; text: string }[];
  }
> = {
  sv: {
    welcome: "Välkommen till",
    role: "Webbutvecklare · Malmö",
    loaded: "Sidan har laddats",
    loading: (percent) => `Laddar sidan, ${percent} procent`,
    statuses: [
      { from: 0, text: "Startar motorerna" },
      { from: 28, text: "Tänder solen" },
      { from: 58, text: "Sätter planeterna i omlopp" },
      { from: 88, text: "Klar för avfärd" },
    ],
  },
  en: {
    welcome: "Welcome to",
    role: "Web Developer · Malmö",
    loaded: "Page loaded",
    loading: (percent) => `Loading page, ${percent} percent`,
    statuses: [
      { from: 0, text: "Starting the engines" },
      { from: 28, text: "Igniting the sun" },
      { from: 58, text: "Putting the planets in orbit" },
      { from: 88, text: "Ready for launch" },
    ],
  },
};

const blockScroll = (event: Event) => {
  event.preventDefault();
  event.stopImmediatePropagation();
};

const Preloader = () => {
  const { pathname } = useLocation();
  const t = copy[useLang().lang];
  const [tasks] = useState(() =>
    pathname === "/" ? ["fonts", "window", "scene"] : ["fonts", "window"]
  );
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.fonts.ready.then(() => markReady("fonts"));
    if (document.readyState === "complete") markReady("window");
    else window.addEventListener("load", () => markReady("window"), { once: true });
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("is-preloading");
    window.addEventListener("wheel", blockScroll, { capture: true, passive: false });
    window.addEventListener("touchmove", blockScroll, { capture: true, passive: false });
    return () => {
      root.classList.remove("is-preloading");
      window.removeEventListener("wheel", blockScroll, { capture: true });
      window.removeEventListener("touchmove", blockScroll, { capture: true });
    };
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minDuration = reduced ? 400 : MIN_DURATION;
    const start = performance.now();
    let completed = tasks.filter(isReady).length;
    let shown = 0;
    let frame = 0;
    let finished = false;

    const unsubscribe = onReadyChange(() => {
      completed = tasks.filter(isReady).length;
    });

    const tick = (now: number) => {
      const elapsed = now - start;
      const timedOut = elapsed > MAX_DURATION;
      const real = timedOut ? 1 : completed / tasks.length;
      // Creep forward while waiting, but never past the next unfinished task.
      const creep = Math.min(1 - Math.exp(-elapsed / 2400), (completed + 0.85) / tasks.length);
      const timeCap = Math.min(1, elapsed / minDuration);
      const target = Math.min(Math.max(real, creep), real === 1 ? 1 : 0.99, Math.max(timeCap, 0.06));

      shown += (target - shown) * 0.08;
      if (target === 1 && shown > 0.995) shown = 1;

      setProgress(shown);

      if (shown === 1 && !finished) {
        finished = true;
        window.setTimeout(() => setLeaving(true), 280);
        return;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      unsubscribe();
    };
  }, [tasks]);

  useEffect(() => {
    if (!leaving) return;
    window.removeEventListener("wheel", blockScroll, { capture: true });
    window.removeEventListener("touchmove", blockScroll, { capture: true });
    window.scrollTo(0, 0);
    document.documentElement.classList.remove("is-preloading");
    const timer = window.setTimeout(() => setDone(true), EXIT_DURATION);
    return () => window.clearTimeout(timer);
  }, [leaving]);

  if (done) return null;

  const percent = Math.round(progress * 100);
  const status = [...t.statuses].reverse().find((item) => percent >= item.from)?.text;

  return (
    <div
      className={`preloader ${leaving ? "is-leaving" : ""}`}
      role="status"
      aria-live="polite"
      aria-busy={!leaving}
      aria-label={leaving ? t.loaded : t.loading(percent)}
    >
      <div className="preloader__stars" aria-hidden="true" />
      <div className="preloader__stars preloader__stars--far" aria-hidden="true" />

      <div className="preloader__core">
        <div className="preloader__system" aria-hidden="true">
          <div className="preloader__plane">
            <span className="preloader__ring preloader__ring--1"><i /></span>
            <span className="preloader__ring preloader__ring--2"><i /></span>
            <span className="preloader__ring preloader__ring--3"><i /></span>
          </div>
          <span className="preloader__sun" />
        </div>

        <p className="preloader__name">
          <span className="preloader__welcome">{t.welcome}</span>
          <span className="preloader__title">Hannes Linnér</span>
          <span className="preloader__role">{t.role}</span>
        </p>

        <div className="preloader__bar" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>

        <div className="preloader__meta" aria-hidden="true">
          <span key={status} className="preloader__status">{status}</span>
          <span className="preloader__percent">{String(percent).padStart(3, "0")}</span>
        </div>
      </div>
    </div>
  );
};

export default Preloader;
