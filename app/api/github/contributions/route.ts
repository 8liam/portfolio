import { NextResponse } from "next/server";

import { CONTRIBUTIONS_FEED_CONFIG as config } from "@/src/lib/github/contributions-feed.config";
import {
  fetchContributionsFeed,
  parseWeeks,
} from "@/src/lib/github/contributions-feed";
import type { FeedError } from "@/src/lib/github/contributions-feed.types";

const CACHE_CONTROL = `public, s-maxage=${config.cacheMaxAgeSeconds}, stale-while-revalidate=${config.cacheMaxAgeSeconds * config.staleMultiplier}`;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const result = await fetchContributionsFeed(
    parseWeeks(searchParams.get(config.weeksParam)),
  );

  if (!result.ok) {
    return NextResponse.json<FeedError>(
      { error: result.error },
      { status: result.status },
    );
  }
  return NextResponse.json(result.feed, {
    headers: { "Cache-Control": CACHE_CONTROL },
  });
}
