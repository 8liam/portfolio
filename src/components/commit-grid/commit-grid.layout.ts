import { COMMIT_GRID_CONFIG as config } from "./commit-grid.config";
import type { RingLayout } from "./commit-grid.types";

/**
 * Weeks run around the ring, weekdays are concentric tracks (Sunday outermost).
 * Track height is picked so cells are square at the middle of the ring.
 */
export function ringLayout(
  width: number,
  height: number,
  weekCount: number,
): RingLayout {
  const weeks = Math.max(weekCount, config.ring.minWeeks);
  const days = config.daysPerWeek;
  const outerRadius = (Math.min(width, height) / 2) * (1 - config.ring.marginRatio);
  const heightPerRadius =
    ((2 * Math.PI) / weeks) / (1 - (days * Math.PI) / weeks);
  const innerRadius = outerRadius / (1 + days * heightPerRadius);
  return {
    width,
    height,
    cx: width / 2,
    cy: height / 2,
    outerRadius,
    innerRadius,
    trackHeight: innerRadius * heightPerRadius,
    weekCount,
    step: (2 * Math.PI) / weekCount,
  };
}

export const weekAngle = (layout: RingLayout, week: number): number =>
  config.ring.startAngle + week * layout.step;

/** radius of the outer edge of a weekday track */
export const trackOuterRadius = (layout: RingLayout, weekday: number): number =>
  layout.outerRadius - weekday * layout.trackHeight;

/** centre point of a cell */
export function cellCentre(
  layout: RingLayout,
  week: number,
  weekday: number,
): { x: number; y: number } {
  const angle = weekAngle(layout, week + 0.5);
  const radius = trackOuterRadius(layout, weekday) - layout.trackHeight / 2;
  return {
    x: layout.cx + Math.cos(angle) * radius,
    y: layout.cy + Math.sin(angle) * radius,
  };
}
