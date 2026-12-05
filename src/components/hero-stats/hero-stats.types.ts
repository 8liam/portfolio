import type { ContributionStats } from "@/src/lib/github/contribution-stats.types";
import type { LastPush } from "@/src/lib/github/last-push.types";

export type HeroStatsProps = {
  stats: ContributionStats;
  lastPush: LastPush | null;
};
