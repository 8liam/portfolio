import type { ContributionCalendar } from "@/src/lib/github/contributions.types";

export type CommitGridProps = {
  calendar: ContributionCalendar;
};

export type Rgb = readonly [number, number, number];

export type RingLayout = {
  width: number;
  height: number;
  cx: number;
  cy: number;
  outerRadius: number;
  innerRadius: number;
  trackHeight: number;
  weekCount: number;
  /** angle of one week, in radians */
  step: number;
};

export type HoverTarget = {
  week: number;
  weekday: number;
};

export type HoverFade = {
  week: number;
  weekday: number;
  from: number;
  to: 0 | 1;
  startedAt: number;
};

/** a count to draw, with its eased 0..1 visibility */
export type CellNumber = {
  week: number;
  weekday: number;
  progress: number;
};
