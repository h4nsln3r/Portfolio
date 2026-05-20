import { useLayoutEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

const reduced =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useCvAnimations() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    // Disable CSS scroll-snap (conflicts with Lenis)
    document.documentElement.style.scrollSnapType = "none";
    document.documentElement.style.scrollBehavior = "auto";

    let lenis: Lenis | null = null;

    let tick: ((time: number) => void) | null = null;

    if (!reduced) {
      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        syncTouch: false,
      });

      lenis.on("scroll", ScrollTrigger.update);

      tick = (time: number) => lenis!.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    // ── Animations ──────────────────────────────────────────────────────────
    const ctx = gsap.context(() => {
      if (reduced) {
        root.querySelectorAll<HTMLElement>("[data-reveal], [data-hero-reveal]").forEach((el) => {
          gsap.set(el, { opacity: 1, y: 0 });
        });
        return;
      }

      // Hero: staggered reveal on page load
      const heroEls = gsap.utils.toArray<HTMLElement>(root.querySelectorAll("[data-hero-reveal]"));
      if (heroEls.length) {
        gsap.set(heroEls, { opacity: 0, y: 44 });
        gsap.to(heroEls, {
          opacity: 1,
          y: 0,
          duration: 1.15,
          stagger: 0.13,
          ease: "power3.out",
          delay: 0.15,
        });
      }

      // Sections: scroll-triggered reveal
      gsap.utils.toArray<HTMLElement>(root.querySelectorAll("[data-reveal]")).forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 56 },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 87%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      ScrollTrigger.refresh();
    }, root);

    return () => {
      ctx.revert();
      if (lenis) {
        if (tick) gsap.ticker.remove(tick);
        lenis.destroy();
      }
      ScrollTrigger.getAll().forEach((st) => st.kill());
      // Restore scroll behaviour when leaving CV page
      document.documentElement.style.scrollSnapType = "";
      document.documentElement.style.scrollBehavior = "";
    };
  }, []);

  return rootRef;
}
