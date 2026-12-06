export type ContributionStats = {
  total: number;
  activeDays: number;
  longestStreak: number;
  currentStreak: number;
  /** Contributions on the calendar's last day, i.e. today. */
  today: number;
  busiest: { date: string; count: number } | null;
};
