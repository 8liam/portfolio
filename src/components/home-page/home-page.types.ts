import type { ContributionStats } from "@/src/lib/github/contribution-stats.types";
import type { ContributionCalendar } from "@/src/lib/github/contributions.types";

export type HomePageProps = {
  calendar: ContributionCalendar;
  stats: ContributionStats;
};
