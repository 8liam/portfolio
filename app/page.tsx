import type { Metadata } from "next";

import { HomePage } from "@/src/components/home-page/home-page.component";
import { contributionStats } from "@/src/lib/github/contribution-stats";
import { getContributionCalendar } from "@/src/lib/github/contributions";
import { getLastPush } from "@/src/lib/github/last-push";
import { homeJsonLd } from "@/src/lib/seo/home-json-ld";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function Home() {
  const [calendar, lastPush] = await Promise.all([
    getContributionCalendar(),
    getLastPush(),
  ]);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: homeJsonLd() }}
      />
      <HomePage
        calendar={calendar}
        stats={contributionStats(calendar)}
        lastPush={lastPush}
      />
    </>
  );
}
