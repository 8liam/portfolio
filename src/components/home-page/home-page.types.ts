import type { ContributionStats } from "@/src/lib/github/contribution-stats.types";
import type { ContributionCalendar } from "@/src/lib/github/contributions.types";
import type { LastPush } from "@/src/lib/github/last-push.types";

export type HomePageProps = {
  calendar: ContributionCalendar;
  stats: ContributionStats;
  lastPush: LastPush | null;
};
