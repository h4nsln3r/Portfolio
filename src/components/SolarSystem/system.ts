import type { MutableRefObject } from "react";
import type { Object3D } from "three";

export type Phase = "intro" | "orbit" | "diving" | "inside" | "returning";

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
