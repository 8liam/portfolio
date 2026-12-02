export type FeedContribution = {
  date: string;
  count: number;
  color: string;
};

export type ContributionsFeed = {
  username: string;
  contributions: readonly FeedContribution[];
  totalContributions: number;
  calendarStart: string;
};

export type FeedError = { error: string };
