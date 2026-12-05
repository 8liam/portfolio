import { CommitGrid } from "@/src/components/commit-grid/commit-grid.component";
import { HeroStats } from "@/src/components/hero-stats/hero-stats.component";
import { HomeIntro } from "@/src/components/home-intro/home-intro.component";
import { HomeProjects } from "@/src/components/home-projects/home-projects.component";
import { ProfileDock } from "@/src/components/profile-dock/profile-dock.component";

import { HOME_PAGE_CONFIG as config } from "./home-page.config";
import type { HomePageProps } from "./home-page.types";

export function HomePage({ calendar, stats, lastPush }: HomePageProps) {
  return (
    <div className={config.className.root}>
      <header className={config.className.hero}>
        <div className={config.className.intro}>
          <HomeIntro />
        </div>
        <div className={config.className.grid}>
          <CommitGrid calendar={calendar} />
        </div>
        <HeroStats stats={stats} lastPush={lastPush} />
      </header>
      <main>
        <HomeProjects />
      </main>
      <ProfileDock />
    </div>
  );
}
