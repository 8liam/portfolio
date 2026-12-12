import { COMMIT_GRID_CONFIG as config } from "./commit-grid.config";
import { cellKey } from "./commit-grid.hit";
import type {
  CellNumber,
  CentreDurations,
  CentreSample,
  CentreState,
  Fade,
  HoverFade,
  HoverTarget,
} from "./commit-grid.types";

const easeInOutCubic = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const linearProgress = (startedAt: number, now: number, durationMs: number): number =>
  durationMs <= 0 ? 1 : Math.min(1, Math.max(0, (now - startedAt) / durationMs));

function valueAt(fade: Fade, now: number, durationMs: number): number {
  const t = linearProgress(fade.startedAt, now, durationMs);
  return fade.from + (fade.to - fade.from) * easeInOutCubic(t);
}

const isSettled = (startedAt: number, now: number, durationMs: number): boolean =>
  durationMs <= 0 || now - startedAt >= durationMs;

/** point a fade at `to`, continuing from where it is now */
function retarget<T extends Fade>(fade: T, to: 0 | 1, now: number, durationMs: number): T {
  if (fade.to === to) return fade;
  return { ...fade, from: valueAt(fade, now, durationMs), to, startedAt: now };
}

/** point every fade at the new hover target, continuing from where each one is */
export function retargetFades(
  fades: Map<string, HoverFade>,
  next: HoverTarget | null,
  now: number,
  durationMs: number,
): void {
  const nextKey = next ? cellKey(next.week, next.weekday) : null;
  for (const [key, fade] of fades) {
    fades.set(key, retarget(fade, key === nextKey ? 1 : 0, now, durationMs));
  }
  if (next && nextKey && !fades.has(nextKey)) {
    fades.set(nextKey, {
      week: next.week,
      weekday: next.weekday,
      from: 0,
      to: 1,
      startedAt: now,
    });
  }
}

/** current visibility of every live fade; drops finished fade-outs */
export function sampleFades(
  fades: Map<string, HoverFade>,
  now: number,
  durationMs: number,
): { numbers: CellNumber[]; animating: boolean } {
  const numbers: CellNumber[] = [];
  let animating = false;
  for (const [key, fade] of fades) {
    const progress = valueAt(fade, now, durationMs);
    const settled = isSettled(fade.startedAt, now, durationMs);
    if (!settled) animating = true;
    if (settled && fade.to === 0) {
      fades.delete(key);
      continue;
    }
    numbers.push({ week: fade.week, weekday: fade.weekday, progress });
  }
  return { numbers, animating };
}

export const centreDurations = (reduceMotion: boolean): CentreDurations =>
  reduceMotion
    ? { fadeMs: 0, textFadeMs: 0 }
    : { fadeMs: config.centre.fadeMs, textFadeMs: config.centre.textFadeMs };

export const hiddenCentre = (): CentreState => ({
  visibility: { from: 0, to: 0, startedAt: 0 },
  cell: null,
  previous: null,
  textStartedAt: 0,
});

/** show a day in the centre: the portrait fades once, later days only swap text */
export function showCentre(
  state: CentreState,
  target: HoverTarget,
  now: number,
  durations: CentreDurations,
): CentreState {
  const visible = valueAt(state.visibility, now, durations.fadeMs) > 0;
  const same =
    state.cell !== null &&
    state.cell.week === target.week &&
    state.cell.weekday === target.weekday;
  const visibility = retarget(state.visibility, 1, now, durations.fadeMs);
  if (same) return { ...state, visibility };
  if (!visible || state.cell === null) {
    // nothing on screen yet: the text arrives with the fade itself
    return {
      visibility,
      cell: target,
      previous: null,
      textStartedAt: now - durations.textFadeMs,
    };
  }
  return { visibility, cell: target, previous: state.cell, textStartedAt: now };
}

/** bring the portrait back; the last day's text fades out with the detail */
export const hideCentre = (
  state: CentreState,
  now: number,
  durations: CentreDurations,
): CentreState => ({
  ...state,
  visibility: retarget(state.visibility, 0, now, durations.fadeMs),
});

export function sampleCentre(
  state: CentreState,
  now: number,
  durations: CentreDurations,
): CentreSample {
  const visibility = valueAt(state.visibility, now, durations.fadeMs);
  const textMix = easeInOutCubic(
    linearProgress(state.textStartedAt, now, durations.textFadeMs),
  );
  const animating =
    !isSettled(state.visibility.startedAt, now, durations.fadeMs) ||
    (state.previous !== null && textMix < 1);
  return {
    visibility,
    cell: state.cell,
    previous: textMix < 1 ? state.previous : null,
    textMix,
    animating,
  };
}

export const hoverFadeMs = (reduceMotion: boolean): number =>
  reduceMotion ? 0 : config.hover.fadeMs;
