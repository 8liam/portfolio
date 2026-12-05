import { COMMIT_GRID_CONFIG as config } from "./commit-grid.config";
import type { HoverTarget, RingLayout } from "./commit-grid.types";

const TAU = 2 * Math.PI;

/** which week/weekday cell sits under a point, or null outside the ring */
export function cellAt(
  layout: RingLayout,
  x: number,
  y: number,
): HoverTarget | null {
  const dx = x - layout.cx;
  const dy = y - layout.cy;
  const radius = Math.hypot(dx, dy);
  if (radius < layout.innerRadius || radius >= layout.outerRadius) return null;
  const angle =
    (((Math.atan2(dy, dx) - config.ring.startAngle) % TAU) + TAU) % TAU;
  const week = Math.floor(angle / layout.step);
  const weekday = Math.floor((layout.outerRadius - radius) / layout.trackHeight);
  if (week >= layout.weekCount || weekday >= config.daysPerWeek) return null;
  return { week, weekday };
}

export const cellKey = (week: number, weekday: number): string =>
  `${week}:${weekday}`;
