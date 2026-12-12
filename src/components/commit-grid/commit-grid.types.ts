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

/** an eased 0..1 transition, retargeted from wherever it currently is */
export type Fade = {
  from: number;
  to: 0 | 1;
  startedAt: number;
};

export type HoverFade = HoverTarget & Fade;

/** centre detail: one visibility fade per visit, text cross-fades between days */
export type CentreState = {
  visibility: Fade;
  cell: HoverTarget | null;
  previous: HoverTarget | null;
  textStartedAt: number;
};

/** centre detail resolved for one frame */
export type CentreFrame<Cell> = {
  visibility: number;
  cell: Cell;
  previous: Cell | null;
  /** 0 = previous day's text, 1 = current day's text */
  textMix: number;
};

/** a count to draw, with its eased 0..1 visibility */
export type CellNumber = {
  week: number;
  weekday: number;
  progress: number;
};

export type CentreDurations = {
  fadeMs: number;
  textFadeMs: number;
};

export type CentreSample = {
  visibility: number;
  cell: HoverTarget | null;
  previous: HoverTarget | null;
  textMix: number;
  animating: boolean;
};
