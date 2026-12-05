import { LocalClock } from "@/src/components/local-clock/local-clock.component";
import { RelativeTime } from "@/src/components/relative-time/relative-time.component";

import { HERO_STATS_CONFIG as config } from "./hero-stats.config";
import type { HeroStatsProps } from "./hero-stats.types";

export function HeroStats({ stats, lastPush }: HeroStatsProps) {
  const { className } = config;
  return (
    <dl aria-label={config.label} className={className.root}>
      <div className={`${className.item} ${className.corner.topLeft}`}>
        <dt>{config.place}</dt>
        <dd className={className.value}>
          <LocalClock />
        </dd>
      </div>
      <div className={`${className.item} ${className.corner.topRight}`}>
        <dt>{config.period}</dt>
        <dd className={className.value}>
          {stats.total.toLocaleString(config.locale)} contributions
        </dd>
      </div>
      <div className={`${className.item} ${className.corner.bottomLeft}`}>
        <dt>Last push</dt>
        <dd className={className.value}>
          {lastPush ? (
            <>
              {lastPush.repo}, <RelativeTime iso={lastPush.pushedAt} />
            </>
          ) : (
            config.none
          )}
        </dd>
      </div>
      <div className={`${className.item} ${className.corner.bottomRight}`}>
        <dt>Streak</dt>
        <dd className={className.value}>
          {stats.currentStreak} now, {stats.longestStreak} best
        </dd>
      </div>
    </dl>
  );
}
