export const LAST_PUSH_CONFIG = {
  endpoint: "https://api.github.com/graphql",
  tokenEnvVar: "GITHUB_TOKEN",
  mockNodeEnv: "development",
  revalidateSeconds: 600,
  logPrefix: "[github last push]",
  query: `
    query {
      viewer {
        repositories(
          first: 1
          privacy: PUBLIC
          ownerAffiliations: OWNER
          orderBy: { field: PUSHED_AT, direction: DESC }
        ) {
          nodes {
            name
            pushedAt
          }
        }
      }
    }
  `,
  mock: { name: "portfolio", hoursAgo: 3 },
  msPerHour: 3_600_000,
} as const;
