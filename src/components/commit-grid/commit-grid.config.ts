export const COMMIT_GRID_CONFIG = {
  palette: {
    ground: "#0d0d0d",
    /** index 0 = empty day, 1..4 = quartile levels */
    levels: ["#1a1a1a", "#3a3a3a", "#666666", "#9c9c9c", "#f0f0f0"],
  },
  levelQuantiles: [0.25, 0.5, 0.75],
  daysPerWeek: 7,
  ring: {
    /** empty space around the outer track, as a share of the half-size */
    marginRatio: 0.12,
    /** space between cells, as a share of track height */
    gapRatio: 0.1,
    minGapPx: 2,
    /** week 0 starts at 12 o'clock and runs clockwise */
    startAngle: -Math.PI / 2,
    /** floor for the week count used to size tracks, keeps the maths stable */
    minWeeks: 32,
  },
  centre: {
    dateLocale: "en-AU",
    dateFormat: { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" },
    countLabel: (count: number): string =>
      count === 1 ? "contribution" : "contributions",
    textColor: "#ededed",
    mutedColor: "#8c8c8c",
    /** font sizes as a share of the portrait radius */
    countRatio: 0.55,
    dateRatio: 0.15,
    labelRatio: 0.11,
    minFontPx: 9,
    lineGapRatio: 0.12,
  },
  photo: {
    src: "/headshot-halftone.png",
    /** gap between photo edge and inner track, as a share of the inner radius */
    gapRatio: 0.035,
  },
  maxDevicePixelRatio: 2,
  ripple: {
    msPerCell: 62,
    cellDurationMs: 520,
    glow: 0.35,
  },
  hover: {
    /** count text colour on light cells (top level) and on every other cell */
    textOnLight: "#0d0d0d",
    textOnDark: "#ededed",
    lightLevelFrom: 4,
    fontWeight: 500,
    /** glyphs the canvas font must have loaded before the first hover */
    fontLoadText: "0123456789",
    fontRatio: 0.4,
    minFontPx: 10,
    maxFontPx: 24,
    fadeMs: 220,
    /** number starts this fraction of its full size and grows to 1 */
    scaleFrom: 0.6,
  },
  label: (total: number): string =>
    `Liam Grant's GitHub contribution graph for the last year: ${total.toLocaleString("en-AU")} contributions`,
  className: {
    container:
      "relative w-full max-h-[90dvh] overflow-hidden bg-[var(--home-ground)] aspect-square desktop-fit:max-h-none desktop-fit:aspect-auto desktop-fit:h-full",
    canvas: "absolute inset-0 block h-full w-full",
  },
} as const;
