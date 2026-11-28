import type { RefObject } from "react";

export type MousePosition = { x: number; y: number };

export type MouseOrbitControlsProps = {
  mouse: RefObject<MousePosition>;
};
