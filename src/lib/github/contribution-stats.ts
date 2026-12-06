import type {
  ContributionCalendar,
  ContributionDay,
} from "./contributions.types";
import type { ContributionStats } from "./contribution-stats.types";

/** Streaks follow GitHub: today may still be empty without breaking the run. */
export function contributionStats(
  calendar: ContributionCalendar,
): ContributionStats {
  const days: readonly ContributionDay[] = calendar.weeks.flat();
  let longestStreak = 0;
  let run = 0;
  let busiest: ContributionStats["busiest"] = null;
  let activeDays = 0;
  for (const day of days) {
    if (day.count > 0) {
      activeDays += 1;
      run += 1;
      longestStreak = Math.max(longestStreak, run);
      if (busiest === null || day.count > busiest.count) {
        busiest = { date: day.date, count: day.count };
      }
    } else {
      run = 0;
    }
  }

  let currentStreak = 0;
  let index = days.length - 1;
  if (days[index]?.count === 0) index -= 1;
  while (index >= 0 && (days[index]?.count ?? 0) > 0) {
    currentStreak += 1;
    index -= 1;
  }

  return {
    total: calendar.total,
    activeDays,
    longestStreak,
    currentStreak,
    today: days[days.length - 1]?.count ?? 0,
    busiest,
  };
}
