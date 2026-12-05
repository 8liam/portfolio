import { calendarFromCounts } from "./contributions.calendar";
import { CONTRIBUTIONS_MOCK_CONFIG as mock } from "./contributions.mock.config";
import type { ContributionCalendar } from "./contributions.types";

/** Small seeded PRNG so the mock looks the same on every reload. */
function mulberry32(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Plausible fake activity: quieter weekends, streaks, and the odd dead stretch. */
export function mockCalendar(now: Date): ContributionCalendar {
  const random = mulberry32(mock.seed);
  return calendarFromCounts(now, (dayIndex, weekday) => {
    const phase = Math.sin(dayIndex / mock.wavelengthDays) * 0.5 + 0.5;
    const weekend = weekday === 0 || weekday === 6 ? mock.weekendFactor : 1;
    const active = random() < mock.activeChance * weekend * (0.4 + phase);
    if (!active) return 0;
    return 1 + Math.floor(random() ** mock.skew * mock.maxCount * (0.3 + phase));
  });
}
