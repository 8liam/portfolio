export const ARCHIVE_CONTRIBUTIONS_CONFIG = {
  endpoint: "/api/github/contributions",
  weeksParam: "weeks",
  defaultWeeks: 53,
  daysPerWeek: 7,
  emptyColor: "#FFF",
  githubEmptyColor: "#ebedf0",
  profileUrl: "https://github.com/8liam",
  label: "GITHUB CONTRIBUTIONS",
  fallbackError: "Failed to fetch contributions",
} as const;
