/**
 * Free-roaming swimmers. Each element marked with `data-swim` wanders on its own: speed drifts,
 * it darts now and then, turns around at random and always faces the way it is moving.
 *
 * data-speed: cruise speed in viewport widths per second
 * data-dir:   "left" | "right" starting heading
 * data-roam:  optional half-width (in viewport widths) to stay around the element's home position;
 *             without it the swimmer crosses the whole screen and may leave it for a while.
 */

type SwimState = {
  el: HTMLElement;
  face: HTMLElement | null;
  speed: number;
  roam: number | null;
  x: number;
  heading: 1 | -1;
  facing: number;
  y: number;
  prevY: number;
  tilt: number;
  dart: number;
  turnCooldown: number;
  freq: [number, number, number, number];
  phase: [number, number, number, number];
  amp: [number, number];
};

const FULL_MIN = -0.35;
const FULL_MAX = 1.15;

const rand = (min: number, max: number) => min + Math.random() * (max - min);

export const createSwimmers = (root: HTMLElement) => {
  const swimmers: SwimState[] = Array.from(root.querySelectorAll<HTMLElement>("[data-swim]")).map((el) => {
    const roamAttr = el.dataset.roam;
    const roam = roamAttr ? Number(roamAttr) : null;
    const heading: 1 | -1 = el.dataset.dir === "left" ? -1 : 1;
    return {
      el,
      face: el.querySelector<HTMLElement>(".ww-face"),
      speed: Number(el.dataset.speed ?? 0.05),
      roam,
      x: roam === null ? rand(-0.1, 0.9) : rand(-roam, roam),
      heading,
      facing: heading,
      y: 0,
      prevY: 0,
      tilt: 0,
      dart: 0,
      turnCooldown: rand(2, 6),
      freq: [rand(0.15, 0.35), rand(0.5, 0.9), rand(0.2, 0.45), rand(0.7, 1.3)],
      phase: [rand(0, 6.28), rand(0, 6.28), rand(0, 6.28), rand(0, 6.28)],
      amp: [rand(18, 46), rand(6, 14)],
    };
  });

  const turn = (s: SwimState) => {
    s.heading = s.heading === 1 ? -1 : 1;
    s.turnCooldown = rand(3, 9);
  };

  return (time: number, dt: number) => {
    const vw = window.innerWidth;
    swimmers.forEach((s) => {
      s.turnCooldown -= dt;

      const min = s.roam === null ? FULL_MIN : -s.roam;
      const max = s.roam === null ? FULL_MAX : s.roam;
      const headingOut = (s.heading === 1 && s.x > max) || (s.heading === -1 && s.x < min);
      if (headingOut) turn(s);
      else if (s.turnCooldown <= 0 && Math.random() < dt * 0.12) turn(s);

      if (s.dart < 0.05 && Math.random() < dt * 0.07) s.dart = rand(1.2, 2.4);
      s.dart *= Math.exp(-dt * 1.6);

      // Turning around: ease the facing over, slowing down while side-on.
      s.facing += (s.heading - s.facing) * (1 - Math.exp(-dt * 5));
      const cruise =
        0.75 +
        0.35 * Math.sin(time * s.freq[0] + s.phase[0]) +
        0.2 * Math.sin(time * s.freq[1] + s.phase[1]);
      const speed = s.speed * Math.max(0.15, cruise + s.dart);
      s.x += speed * s.facing * dt;

      s.prevY = s.y;
      s.y =
        s.amp[0] * Math.sin(time * s.freq[2] + s.phase[2]) +
        s.amp[1] * Math.sin(time * s.freq[3] + s.phase[3]);
      const climb = (s.y - s.prevY) / Math.max(dt, 1e-3);
      const tiltTarget = Math.max(-16, Math.min(16, climb * 0.5));
      s.tilt += (tiltTarget - s.tilt) * (1 - Math.exp(-dt * 4));

      s.el.style.transform = `translate3d(${(s.x * vw).toFixed(1)}px, ${s.y.toFixed(1)}px, 0)`;
      if (s.face) {
        const flip = Math.abs(s.facing) < 0.04 ? 0.04 * Math.sign(s.facing || 1) : s.facing;
        s.face.style.transform = `scaleX(${flip.toFixed(3)}) rotate(${s.tilt.toFixed(2)}deg)`;
      }
    });
  };
};
