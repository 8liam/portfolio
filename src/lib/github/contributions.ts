import { CONTRIBUTIONS_CONFIG as config } from "./contributions.config";
import { contributionsResponseSchema } from "./contributions.schema";
import { startOfZonedDay } from "@/src/utils/zoned-date";
import { ZONED_DATE_CONFIG } from "@/src/utils/zoned-date.config";
import { calendarFromCounts } from "./contributions.calendar";
import { mockCalendar } from "./contributions.mock";
import type {
  ContributionCalendar,
  ContributionDay,
  ContributionWeek,
} from "./contributions.types";

const MS_PER_DAY = ZONED_DATE_CONFIG.msPerDay;

/** Blank calendar so the grid still lays out when GitHub is unreachable. */
export const emptyCalendar = (now: Date): ContributionCalendar =>
  calendarFromCounts(now, () => 0);

export async function getContributionCalendar(
  now: Date = new Date(),
): Promise<ContributionCalendar> {
  const token = process.env[config.tokenEnvVar]?.trim();
  if (!token && process.env.NODE_ENV === config.mockNodeEnv) {
    console.warn(config.logPrefix, `${config.tokenEnvVar} is not set, using mock data`);
    return mockCalendar(now);
  }
  if (!token) {
    console.error(config.logPrefix, `${config.tokenEnvVar} is not set`);
    return emptyCalendar(now);
  }

  const from = startOfZonedDay(
    new Date(now.getTime() - (config.windowDays - 1) * MS_PER_DAY),
  );

  try {
    const response = await fetch(config.endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: config.query,
        variables: { from: from.toISOString(), to: now.toISOString() },
      }),
      next: { revalidate: config.revalidateSeconds },
    });

    if (!response.ok) {
      console.error(config.logPrefix, `HTTP ${response.status}`);
      return emptyCalendar(now);
    }

    const parsed = contributionsResponseSchema.safeParse(await response.json());
    if (!parsed.success) {
      console.error(config.logPrefix, "unexpected response shape");
      return emptyCalendar(now);
    }

    const calendar =
      parsed.data.data.viewer.contributionsCollection.contributionCalendar;
    const weeks: ContributionWeek[] = calendar.weeks.map((week) =>
      week.contributionDays.map(
        (day): ContributionDay => ({
          date: day.date,
          count: day.contributionCount,
          weekday: day.weekday,
        }),
      ),
    );
    return { total: calendar.totalContributions, weeks };
  } catch (error) {
    console.error(config.logPrefix, error);
    return emptyCalendar(now);
  }
}
