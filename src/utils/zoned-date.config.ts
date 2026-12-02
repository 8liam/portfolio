/** AEST (Gold Coast / Brisbane): fixed UTC+10, no daylight saving. */
export const ZONED_DATE_CONFIG = {
  offsetHours: 10,
  msPerHour: 3_600_000,
  msPerDay: 86_400_000,
} as const;
