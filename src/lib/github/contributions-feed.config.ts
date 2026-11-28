export const CONTRIBUTIONS_FEED_CONFIG = {
  endpoint: "https://api.github.com/graphql",
  tokenEnvVar: "GITHUB_TOKEN",
  cacheMaxAgeSeconds: 3600,
  staleMultiplier: 2,
  defaultWeeks: 53,
  maxWeeks: 53,
  daysPerWeek: 7,
  weeksParam: "weeks",
  logPrefix: "[github contributions feed]",
  errors: {
    config: "Server configuration error",
    upstream: "Failed to fetch contributions",
    internal: "Internal server error",
  },
  query: `
    query($from: DateTime!, $to: DateTime!) {
      viewer {
        login
        contributionsCollection(from: $from, to: $to) {
          contributionCalendar {
            weeks {
              contributionDays {
                date
                contributionCount
                color
              }
            }
            totalContributions
          }
        }
      }
    }
  `,
} as const;
