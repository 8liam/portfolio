export const RELATIVE_TIME_CONFIG = {
  refreshMs: 60_000,
  units: [
    { label: "d", ms: 86_400_000 },
    { label: "h", ms: 3_600_000 },
    { label: "m", ms: 60_000 },
  ],
  justNow: "just now",
  suffix: " ago",
} as const;
