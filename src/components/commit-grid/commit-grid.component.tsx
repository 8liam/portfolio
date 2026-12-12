"use client";

import { GeistPixelSquare } from "geist/font/pixel/square";
import { useEffect, useMemo, useRef } from "react";
import { preload } from "react-dom";

import { COMMIT_GRID_CONFIG as config } from "./commit-grid.config";
import {
  drawGrid,
  photoAlphaAt,
  rippleDurationMs,
  type DrawCell,
} from "./commit-grid.draw";
import { cellAt, cellKey } from "./commit-grid.hit";
import {
  centreDurations,
  hiddenCentre,
  hideCentre,
  hoverFadeMs,
  retargetFades,
  sampleCentre,
  sampleFades,
  showCentre,
} from "./commit-grid.hover";
import { ringLayout } from "./commit-grid.layout";
import { levelCuts, levelFor } from "./commit-grid.levels";
import type {
  CentreFrame,
  CentreSample,
  CentreState,
  CommitGridProps,
  HoverFade,
  HoverTarget,
  RingLayout,
} from "./commit-grid.types";

const NUMBER_FONT_FAMILY = GeistPixelSquare.style.fontFamily;

export function CommitGrid({ calendar }: CommitGridProps) {
  // start the portrait download with the HTML instead of after hydration
  preload(config.photo.src, { as: config.photo.preloadAs });
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hoverRef = useRef<HoverTarget | null>(null);
  const fadesRef = useRef<Map<string, HoverFade>>(new Map());
  const centreRef = useRef<CentreState>(hiddenCentre());

  const { cells, cellsByKey, cellKeys, weekCount, totalMs } = useMemo(() => {
    const cuts = levelCuts(calendar.weeks.flatMap((w) => w.map((d) => d.count)));
    const lastWeek = calendar.weeks.length - 1;
    const lastDay = calendar.weeks[lastWeek]?.at(-1)?.weekday ?? 0;
    const built: DrawCell[] = calendar.weeks.flatMap((week, weekIndex) =>
      week.map((day) => ({
        date: day.date,
        week: weekIndex,
        weekday: day.weekday,
        level: levelFor(day.count, cuts),
        count: day.count,
        distance: Math.hypot(lastWeek - weekIndex, lastDay - day.weekday),
      })),
    );
    const realKeys = new Set(built.map((cell) => cellKey(cell.week, cell.weekday)));
    // the first and last weeks are partial: fill them with dead cells so the ring is whole
    const padding: DrawCell[] = calendar.weeks.flatMap((_, weekIndex) =>
      Array.from({ length: config.daysPerWeek }, (_, weekday) => weekday)
        .filter((weekday) => !realKeys.has(cellKey(weekIndex, weekday)))
        .map((weekday) => ({
          date: "",
          week: weekIndex,
          weekday,
          level: 0,
          count: 0,
          distance: Math.hypot(lastWeek - weekIndex, lastDay - weekday),
        })),
    );
    const maxDistance = Math.hypot(lastWeek, config.daysPerWeek - 1);
    const all = [...built, ...padding];
    return {
      cells: all,
      cellsByKey: new Map(all.map((cell) => [cellKey(cell.week, cell.weekday), cell])),
      cellKeys: realKeys,
      weekCount: calendar.weeks.length,
      totalMs: rippleDurationMs(maxDistance),
    };
  }, [calendar]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!container || !canvas || !ctx || weekCount === 0) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const startedAt = performance.now();
    let frame = 0;
    let disposed = false;
    let photo: HTMLImageElement | null = null;
    // when the portrait may start fading in: after load, never before the delay
    let photoShownAt: number | null = null;
    let leaveTimer: ReturnType<typeof setTimeout> | undefined;
    // backing store is reallocated only when one of these changes
    let backingWidth = 0;
    let backingHeight = 0;

    const layoutFor = (): RingLayout =>
      ringLayout(container.clientWidth, container.clientHeight, weekCount);

    const render = (now: number): void => {
      const layout = layoutFor();
      const dpr = Math.min(window.devicePixelRatio || 1, config.maxDevicePixelRatio);
      const nextWidth = Math.round(layout.width * dpr);
      const nextHeight = Math.round(layout.height * dpr);
      if (nextWidth !== backingWidth || nextHeight !== backingHeight) {
        canvas.width = backingWidth = nextWidth;
        canvas.height = backingHeight = nextHeight;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const elapsed = reduceMotion.matches ? totalMs : now - startedAt;
      const { numbers, animating } = sampleFades(
        fadesRef.current,
        now,
        hoverFadeMs(reduceMotion.matches),
      );
      const centre = sampleCentre(
        centreRef.current,
        now,
        centreDurations(reduceMotion.matches),
      );
      const photoAlpha = reduceMotion.matches
        ? photo === null ? 0 : 1
        : photoAlphaAt(now, photoShownAt);
      drawGrid(ctx, layout, cells, elapsed, {
        numbers,
        cellsByKey,
        centre: resolveCentre(centre),
        fontFamily: NUMBER_FONT_FAMILY,
        photo,
        photoAlpha,
      });
      const photoFading = photo !== null && photoAlpha < 1;
      if (elapsed < totalMs || animating || centre.animating || photoFading) {
        frame = requestAnimationFrame(render);
      }
    };

    const resolveCentre = (
      centre: CentreSample,
    ): CentreFrame<DrawCell> | null => {
      const cell =
        centre.cell && cellsByKey.get(cellKey(centre.cell.week, centre.cell.weekday));
      if (!cell) return null;
      const previous =
        centre.previous &&
        cellsByKey.get(cellKey(centre.previous.week, centre.previous.weekday));
      return {
        visibility: centre.visibility,
        cell,
        previous: previous ?? null,
        textMix: centre.textMix,
      };
    };

    const rerender = (): void => {
      cancelAnimationFrame(frame);
      render(performance.now());
    };

    const cancelLeave = (): void => {
      clearTimeout(leaveTimer);
      leaveTimer = undefined;
    };

    const hideCentreNow = (): void => {
      cancelLeave();
      centreRef.current = hideCentre(
        centreRef.current,
        performance.now(),
        centreDurations(reduceMotion.matches),
      );
    };

    const setHover = (target: HoverTarget | null): void => {
      const now = performance.now();
      hoverRef.current = target;
      retargetFades(fadesRef.current, target, now, hoverFadeMs(reduceMotion.matches));
      if (target !== null) {
        cancelLeave();
        centreRef.current = showCentre(
          centreRef.current,
          target,
          now,
          centreDurations(reduceMotion.matches),
        );
      } else if (leaveTimer === undefined) {
        // short gaps (cell gutters, padding cells) must not flash the portrait back
        leaveTimer = setTimeout(() => {
          leaveTimer = undefined;
          hideCentreNow();
          rerender();
        }, config.centre.leaveGraceMs);
      }
      rerender();
    };

    const clearHover = (): void => {
      if (hoverRef.current !== null) setHover(null);
    };

    const onPointerMove = (event: PointerEvent): void => {
      const rect = container.getBoundingClientRect();
      const target = cellAt(
        layoutFor(),
        event.clientX - rect.left,
        event.clientY - rect.top,
      );
      if (!target || !cellKeys.has(cellKey(target.week, target.weekday))) {
        clearHover();
        return;
      }
      const current = hoverRef.current;
      if (target.week === current?.week && target.weekday === current.weekday) {
        return;
      }
      setHover(target);
    };

    const observer = new ResizeObserver(() => {
      clearHover();
      hideCentreNow();
      rerender();
    });
    observer.observe(container);
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", clearHover);
    const image = new Image();
    image.onload = () => {
      if (disposed) return;
      photo = image;
      photoShownAt = Math.max(performance.now(), startedAt + config.photo.fadeInDelayMs);
      rerender();
    };
    image.src = config.photo.src;
    frame = requestAnimationFrame(render);
    void document.fonts
      .load(
        `${config.hover.fontWeight} 16px ${NUMBER_FONT_FAMILY}`,
        config.hover.fontLoadText,
      )
      .then(() => {
        if (!disposed) rerender();
      });

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      cancelLeave();
      observer.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", clearHover);
    };
  }, [cells, cellsByKey, cellKeys, weekCount, totalMs]);

  return (
    <div ref={containerRef} className={config.className.container}>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={config.label(calendar.total)}
        className={config.className.canvas}
      />
    </div>
  );
}
