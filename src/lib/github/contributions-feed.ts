import { startOfZonedDay } from "@/src/utils/zoned-date";
import { ZONED_DATE_CONFIG } from "@/src/utils/zoned-date.config";

import { CONTRIBUTIONS_FEED_CONFIG as config } from "./contributions-feed.config";
import { feedResponseSchema } from "./contributions-feed.schema";
import type { ContributionsFeed } from "./contributions-feed.types";

const MS_PER_DAY = ZONED_DATE_CONFIG.msPerDay;

export type FeedResult =
  | { ok: true; feed: ContributionsFeed }
  | { ok: false; status: 500 | 502; error: string };

export function parseWeeks(raw: string | null): number {
  const weeks = Number.parseInt(raw ?? "", 10);
  return weeks > 0 && weeks <= config.maxWeeks ? weeks : config.defaultWeeks;
}

export async function fetchContributionsFeed(
  weeks: number,
  now: Date = new Date(),
): Promise<FeedResult> {
  const token = process.env[config.tokenEnvVar]?.trim();
  if (!token) {
    console.error(config.logPrefix, `${config.tokenEnvVar} is not set`);
    return { ok: false, status: 500, error: config.errors.config };
  }

  const from = startOfZonedDay(
    new Date(now.getTime() - weeks * config.daysPerWeek * MS_PER_DAY),
  );
  const upstreamFailure: FeedResult = {
    ok: false,
    status: 502,
    error: config.errors.upstream,
  };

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
    });

    if (!response.ok) {
      console.error(config.logPrefix, `HTTP ${response.status}`);
      return upstreamFailure;
    }

    const parsed = feedResponseSchema.safeParse(await response.json());
    if (!parsed.success || parsed.data.errors || !parsed.data.data) {
      console.error(
        config.logPrefix,
        parsed.success ? parsed.data.errors?.[0]?.message : "unexpected shape",
      );
      return upstreamFailure;
    }

    const { viewer } = parsed.data.data;
    const calendar = viewer.contributionsCollection.contributionCalendar;
    const contributions = calendar.weeks.flatMap((week) =>
      week.contributionDays.map((day) => ({
        date: day.date,
        count: day.contributionCount,
        color: day.color,
      })),
    );
    const calendarStart = new Date(contributions[0]?.date ?? from);

    return {
      ok: true,
      feed: {
        username: viewer.login,
        contributions,
        totalContributions: calendar.totalContributions,
        calendarStart: calendarStart.toISOString(),
      },
    };
  } catch (error) {
    console.error(config.logPrefix, error);
    return { ok: false, status: 500, error: config.errors.internal };
  }
}
