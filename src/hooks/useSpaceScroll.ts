import { useLayoutEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

let activeLenis: Lenis | null = null;

export function setSpaceScrollLocked(locked: boolean) {
  if (!activeLenis) return;
  if (locked) activeLenis.stop();
  else activeLenis.start();
}

export function scrollSpaceToTop() {
  if (activeLenis) activeLenis.scrollTo(0, { immediate: true, force: true });
  window.scrollTo(0, 0);
}

export function useSpaceScroll() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    document.documentElement.style.scrollSnapType = "none";
    document.documentElement.style.scrollBehavior = "auto";

    let tick: ((time: number) => void) | null = null;

    if (!reduced) {
      activeLenis = new Lenis({
        duration: 1.4,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        anchors: true,
      });
      activeLenis.on("scroll", ScrollTrigger.update);
      tick = (time: number) => activeLenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      if (reduced) return;

      gsap.utils.toArray<HTMLElement>("[data-space-section]").forEach((section) => {
        const scrub = { trigger: section, scrub: 1 };

        gsap.fromTo(
          section,
          {
            opacity: 0,
            y: 180,
            z: -700,
            rotateX: 34,
            transformPerspective: 1100,
            transformOrigin: "50% 100%",
          },
          {
            opacity: 1,
            y: 0,
            z: 0,
            rotateX: 0,
            ease: "power2.out",
            scrollTrigger: { ...scrub, start: "top bottom", end: "top 40%" },
          }
        );

        const title = section.querySelector("[data-space-title]");
        if (title) {
          gsap.fromTo(
            title,
            { opacity: 0, letterSpacing: "0.7em", filter: "blur(12px)" },
            {
              opacity: 1,
              letterSpacing: "0em",
              filter: "blur(0px)",
              ease: "power3.out",
              scrollTrigger: { ...scrub, start: "top 85%", end: "top 45%" },
            }
          );
        }

        const items = gsap.utils.toArray<HTMLElement>(
          section.querySelectorAll("[data-space-item]")
        );
        items.forEach((item, index) => {
          const side = items.length === 1 ? 0 : (index / (items.length - 1)) * 2 - 1;
          gsap.fromTo(
            item,
            {
              opacity: 0,
              x: side * 160,
              y: 90,
              z: -500,
              rotateY: -side * 38,
              rotateZ: side * 5,
              filter: "blur(10px)",
              transformPerspective: 900,
            },
            {
              opacity: 1,
              x: 0,
              y: 0,
              z: 0,
              rotateY: 0,
              rotateZ: 0,
              filter: "blur(0px)",
              ease: "power3.out",
              scrollTrigger: {
                ...scrub,
                start: `top ${80 - index * 5}%`,
                end: `top ${35 - index * 5}%`,
              },
            }
          );
        });
      });

      ScrollTrigger.refresh();
    }, root);

    return () => {
      ctx.revert();
      if (tick) gsap.ticker.remove(tick);
      activeLenis?.destroy();
      activeLenis = null;
      document.documentElement.style.scrollSnapType = "";
      document.documentElement.style.scrollBehavior = "";
    };
  }, []);

  return rootRef;
}
