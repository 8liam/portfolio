import { COMMIT_GRID_CONFIG as config } from "./commit-grid.config";
import { cellCentre, trackOuterRadius, weekAngle } from "./commit-grid.layout";
import type { CellNumber, Rgb, RingLayout } from "./commit-grid.types";

const easeOutQuart = (t: number): number => 1 - Math.pow(1 - t, 4);

export const hexToRgb = (hex: string): Rgb => [
  parseInt(hex.slice(1, 3), 16),
  parseInt(hex.slice(3, 5), 16),
  parseInt(hex.slice(5, 7), 16),
];

const LEVEL_RGB: readonly Rgb[] = config.palette.levels.map(hexToRgb);

export type DrawCell = {
  week: number;
  weekday: number;
  level: number;
  count: number;
  /** distance in cells from the ripple origin */
  distance: number;
};

export function rippleDurationMs(maxDistance: number): number {
  return maxDistance * config.ripple.msPerCell + config.ripple.cellDurationMs;
}

export function drawGrid(
  ctx: CanvasRenderingContext2D,
  layout: RingLayout,
  cells: readonly DrawCell[],
  elapsedMs: number,
  numbers: readonly CellNumber[] = [],
  fontFamily = "monospace",
  photo: CanvasImageSource | null = null,
): void {
  const { width, height, cx, cy, trackHeight } = layout;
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
      const mixed = empty[k] + (target[k] - empty[k]) * eased;
      return Math.round(mixed + (255 - mixed) * glow);
    };
    const outer = trackOuterRadius(layout, cell.weekday);
    const ro = outer - gap / 2;
    const ri = outer - trackHeight + gap / 2;
    // angular half-gap taken at mid radius so the cell edges stay radial
    const half = gap / 2 / (outer - trackHeight / 2);
    const a0 = weekAngle(layout, cell.week) + half;
    const a1 = weekAngle(layout, cell.week + 1) - half;
    ctx.fillStyle = `rgb(${channel(0)}, ${channel(1)}, ${channel(2)})`;
    ctx.beginPath();
    ctx.arc(cx, cy, ro, a0, a1);
    ctx.arc(cx, cy, ri, a1, a0, true);
    ctx.closePath();
    ctx.fill();
  }

  if (photo !== null) {
    const photoRadius = layout.innerRadius * (1 - config.photo.gapRatio);
    ctx.save();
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
  for (const number of numbers) {
    const cell = cells.find(
      (c) => c.week === number.week && c.weekday === number.weekday,
    );
    if (cell === undefined) continue;
    const centre = cellCentre(layout, cell.week, cell.weekday);
    const scale =
      config.hover.scaleFrom + (1 - config.hover.scaleFrom) * number.progress;
    ctx.save();
    ctx.globalAlpha = number.progress;
    ctx.fillStyle =
      cell.level >= config.hover.lightLevelFrom
        ? config.hover.textOnLight
        : config.hover.textOnDark;
    ctx.translate(centre.x, centre.y);
    ctx.scale(scale, scale);
    ctx.fillText(String(cell.count), 0, 0);
    ctx.restore();
  }
}
