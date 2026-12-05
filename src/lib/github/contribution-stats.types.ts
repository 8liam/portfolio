export type ContributionStats = {
  total: number;
  activeDays: number;
  longestStreak: number;
  currentStreak: number;
  busiest: { date: string; count: number } | null;
};
