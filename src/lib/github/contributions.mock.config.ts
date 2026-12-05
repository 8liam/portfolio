export const CONTRIBUTIONS_MOCK_CONFIG = {
  seed: 8,
  activeChance: 0.7,
  weekendFactor: 0.45,
  wavelengthDays: 23,
  maxCount: 18,
  /** higher = more small days, fewer big ones */
  skew: 2,
} as const;
