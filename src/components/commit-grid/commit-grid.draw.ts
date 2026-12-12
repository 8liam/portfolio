import { COMMIT_GRID_CONFIG as config } from "./commit-grid.config";
import { cellCentre, trackOuterRadius, weekAngle } from "./commit-grid.layout";
import { cellKey } from "./commit-grid.hit";
import type { CellNumber, CentreFrame, Rgb, RingLayout } from "./commit-grid.types";

const easeOutQuart = (t: number): number => 1 - Math.pow(1 - t, 4);
const easeInOutCubic = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export const hexToRgb = (hex: string): Rgb => [
  parseInt(hex.slice(1, 3), 16),
  parseInt(hex.slice(3, 5), 16),
  parseInt(hex.slice(5, 7), 16),
];

const LEVEL_RGB: readonly Rgb[] = config.palette.levels.map(hexToRgb);
/** cells ripple in from the ground so the ring never pops in all at once */
const GROUND_RGB: Rgb = hexToRgb(config.palette.ground);

/** portrait opacity, eased in from the moment it may show */
export function photoAlphaAt(now: number, shownAt: number | null): number {
  if (shownAt === null) return 0;
  const t = Math.min(1, Math.max(0, (now - shownAt) / config.photo.fadeInMs));
  return easeInOutCubic(t);
}

export type DrawCell = {
  /** ISO date, empty for padding cells that fall outside the window */
  date: string;
  week: number;
  weekday: number;
  level: number;
  count: number;
  /** distance in cells from the ripple origin */
  distance: number;
};

/** what sits on top of the ripple: hover numbers, the portrait and the centre detail */
export type DrawOverlay = {
  numbers: readonly CellNumber[];
  cellsByKey: ReadonlyMap<string, DrawCell>;
  centre: CentreFrame<DrawCell> | null;
  fontFamily: string;
  photo: CanvasImageSource | null;
  /** 0..1, the portrait's intro fade */
  photoAlpha: number;
};

/** annular-sector outline of one cell, as the current path */
function traceCell(
  ctx: CanvasRenderingContext2D,
  layout: RingLayout,
  cell: DrawCell,
  gap: number,
): void {
  const { cx, cy, trackHeight } = layout;
  const outer = trackOuterRadius(layout, cell.weekday);
  const ro = outer - gap / 2;
  const ri = outer - trackHeight + gap / 2;
  // angular half-gap taken at mid radius so the cell edges stay radial
  const half = gap / 2 / (outer - trackHeight / 2);
  const a0 = weekAngle(layout, cell.week) + half;
  const a1 = weekAngle(layout, cell.week + 1) - half;
  ctx.beginPath();
  ctx.arc(cx, cy, ro, a0, a1);
  ctx.arc(cx, cy, ri, a1, a0, true);
  ctx.closePath();
}

export function rippleDurationMs(maxDistance: number): number {
  return maxDistance * config.ripple.msPerCell + config.ripple.cellDurationMs;
}

export function drawGrid(
  ctx: CanvasRenderingContext2D,
  layout: RingLayout,
  cells: readonly DrawCell[],
  elapsedMs: number,
  overlay: DrawOverlay,
): void {
  const { width, height, cx, cy, trackHeight } = layout;
  const { numbers, cellsByKey, centre, fontFamily, photo, photoAlpha } = overlay;
  ctx.fillStyle = config.palette.ground;
  ctx.fillRect(0, 0, width, height);

  const gap = Math.max(config.ring.minGapPx, trackHeight * config.ring.gapRatio);
  const empty = LEVEL_RGB[0];
  if (empty === undefined) return;

  for (const cell of cells) {
    const target = LEVEL_RGB[cell.level] ?? empty;
    const progress = Math.min(
      1,
      Math.max(
        0,
        (elapsedMs - cell.distance * config.ripple.msPerCell) /
          config.ripple.cellDurationMs,
      ),
    );
    const eased = easeOutQuart(progress);
    const glow =
      cell.level > 0 ? Math.sin(Math.PI * progress) * config.ripple.glow : 0;
    const channel = (k: 0 | 1 | 2): number => {
      const mixed = GROUND_RGB[k] + (target[k] - GROUND_RGB[k]) * eased;
      return Math.round(mixed + (255 - mixed) * glow);
    };
    ctx.fillStyle = `rgb(${channel(0)}, ${channel(1)}, ${channel(2)})`;
    traceCell(ctx, layout, cell, gap);
    ctx.fill();
  }

  if (photo !== null && photoAlpha > 0) {
    const photoRadius = layout.innerRadius * (1 - config.photo.gapRatio);
    ctx.save();
    ctx.globalAlpha = photoAlpha;
    ctx.beginPath();
    ctx.arc(cx, cy, photoRadius, 0, 2 * Math.PI);
    ctx.clip();
    ctx.drawImage(
      photo,
      cx - photoRadius,
      cy - photoRadius,
      photoRadius * 2,
      photoRadius * 2,
    );
    ctx.restore();
  }

  if (photo !== null && centre !== null && centre.visibility > 0) {
    drawCentreDetail(ctx, layout, centre, fontFamily);
  }

  if (numbers.length === 0) return;
  const fontPx = Math.round(
    Math.min(
      config.hover.maxFontPx,
      Math.max(config.hover.minFontPx, trackHeight * config.hover.fontRatio),
    ),
  );
  ctx.font = `${config.hover.fontWeight} ${fontPx}px ${fontFamily}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.strokeStyle = config.hover.highlightColor;
  ctx.lineWidth = config.hover.highlightWidthPx;
  for (const number of numbers) {
    const cell = cellsByKey.get(cellKey(number.week, number.weekday));
    if (cell === undefined) continue;
    ctx.globalAlpha = number.progress * config.hover.highlightAlpha;
    traceCell(ctx, layout, cell, gap);
    ctx.stroke();
    const centrePoint = cellCentre(layout, cell.week, cell.weekday);
    const scale =
      config.hover.scaleFrom + (1 - config.hover.scaleFrom) * number.progress;
    ctx.save();
    ctx.globalAlpha = number.progress;
    ctx.fillStyle =
      cell.level >= config.hover.lightLevelFrom
        ? config.hover.textOnLight
        : config.hover.textOnDark;
    ctx.translate(centrePoint.x, centrePoint.y);
    ctx.scale(scale, scale);
    ctx.fillText(String(cell.count), 0, 0);
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}

const DAY_FORMAT = new Intl.DateTimeFormat(
  config.centre.dateLocale,
  config.centre.dateFormat,
);

const formatDay = (date: string): string =>
  DAY_FORMAT.format(new Date(`${date}T00:00:00Z`));

/** covers the portrait with the hovered day's date and count; text cross-fades between days */
function drawCentreDetail(
  ctx: CanvasRenderingContext2D,
  layout: RingLayout,
  centre: CentreFrame<DrawCell>,
  fontFamily: string,
): void {
  const { cx, cy, innerRadius } = layout;
  const radius = innerRadius * (1 - config.photo.gapRatio);

  ctx.save();
  ctx.globalAlpha = centre.visibility;
  ctx.fillStyle = config.palette.ground;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
  ctx.fill();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  if (centre.previous !== null) {
    ctx.globalAlpha = centre.visibility * (1 - centre.textMix);
    drawDayText(ctx, layout, centre.previous, fontFamily);
  }
  ctx.globalAlpha = centre.visibility * centre.textMix;
  drawDayText(ctx, layout, centre.cell, fontFamily);
  ctx.restore();
}

/** date, count and label stacked on the centre, at the current globalAlpha */
function drawDayText(
  ctx: CanvasRenderingContext2D,
  layout: RingLayout,
  cell: DrawCell,
  fontFamily: string,
): void {
  const { cx, cy, innerRadius } = layout;
  const radius = innerRadius * (1 - config.photo.gapRatio);
  const px = (ratio: number): number =>
    Math.max(config.centre.minFontPx, Math.round(radius * ratio));
  const countPx = px(config.centre.countRatio);
  const datePx = px(config.centre.dateRatio);
  const labelPx = px(config.centre.labelRatio);
  const gap = radius * config.centre.lineGapRatio;
  const blockHeight = datePx + gap + countPx + gap + labelPx;
  const top = cy - blockHeight / 2;

  ctx.fillStyle = config.centre.mutedColor;
  ctx.font = `${config.hover.fontWeight} ${datePx}px ${fontFamily}`;
  ctx.fillText(cell.date === "" ? "" : formatDay(cell.date), cx, top + datePx / 2);
  ctx.fillStyle = config.centre.textColor;
  ctx.font = `${config.hover.fontWeight} ${countPx}px ${fontFamily}`;
  ctx.fillText(String(cell.count), cx, top + datePx + gap + countPx / 2);
  ctx.fillStyle = config.centre.mutedColor;
  ctx.font = `${config.hover.fontWeight} ${labelPx}px ${fontFamily}`;
  ctx.fillText(
    config.centre.countLabel(cell.count),
    cx,
    top + datePx + gap + countPx + gap + labelPx / 2,
  );
}
