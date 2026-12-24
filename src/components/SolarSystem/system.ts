import type { MutableRefObject } from "react";
import type { Object3D } from "three";

export type Phase = "intro" | "orbit" | "diving" | "inside" | "returning";

/** Length of the camera plunge into the ocean planet; the bubble overlay is timed against it. */
export const OCEAN_DIVE_SECONDS = 3.4;

/** Planet scale while hovered or selected. */
export const HOVER_SCALE = 1.18;

export type SystemRefs = {
  clock: MutableRefObject<number>;
  timeScale: MutableRefObject<number>;
  /** Page scroll measured in viewport heights. */
  scroll: MutableRefObject<number>;
  registry: Map<string, Object3D>;
};

export type BodyHandlers = {
  hovered: string | null;
  selected: string | null;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
};
