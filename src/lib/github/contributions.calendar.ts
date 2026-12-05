import { startOfZonedDay, toZoned } from "@/src/utils/zoned-date";
import { ZONED_DATE_CONFIG } from "@/src/utils/zoned-date.config";
import { CONTRIBUTIONS_CONFIG as config } from "./contributions.config";
import type {
  ContributionCalendar,
  ContributionDay,
} from "./contributions.types";

const MS_PER_DAY = ZONED_DATE_CONFIG.msPerDay;

const toIsoDate = (date: Date): string => date.toISOString().slice(0, 10);

/** Builds the full window ending today, grouped into Sunday-first weeks. */
export function calendarFromCounts(
  now: Date,
  countFor: (dayIndex: number, weekday: number) => number,
): ContributionCalendar {
  const weeks: ContributionDay[][] = [];
  let total = 0;
  for (let i = config.windowDays - 1; i >= 0; i--) {
    const date = toZoned(startOfZonedDay(new Date(now.getTime() - i * MS_PER_DAY)));
    const weekday = date.getUTCDay();
    const count = countFor(config.windowDays - 1 - i, weekday);
    total += count;
    const day: ContributionDay = { date: toIsoDate(date), count, weekday };
    const current = weeks[weeks.length - 1];
    if (current === undefined || weekday === 0) weeks.push([day]);
    else current.push(day);
  }
  return { total, weeks };
}
