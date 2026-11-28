"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import type {
  ContributionsFeed,
  FeedError,
} from "@/src/lib/github/contributions-feed.types";

import { ARCHIVE_CONTRIBUTIONS_CONFIG as config } from "./archive-contributions.config";
import type { ArchiveContributionsProps } from "./archive-contributions.types";

type CellColor = (week: number, day: number) => string | undefined;

function renderGrid(weekCount: number, getCellColor: CellColor) {
  return (
    <div className="flex w-full flex-1 min-h-0">
      {Array.from({ length: weekCount }).map((_, weekIndex) => (
        <div key={weekIndex} className="flex flex-col flex-1">
          {Array.from({ length: config.daysPerWeek }).map((__, dayIndex) => {
            const isLastWeek = weekIndex === weekCount - 1;
            return (
              <div
                key={`${weekIndex}-${dayIndex}`}
                className={`flex-1 min-h-[25px] border-b border-[#1C1C21] ${isLastWeek ? "" : "border-r"} hover:!bg-neutral-600 duration-600`}
                style={{ backgroundColor: getCellColor(weekIndex, dayIndex) }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

export function ArchiveContributions({ weeks }: ArchiveContributionsProps) {
  const [data, setData] = useState<ContributionsFeed | null>(null);
  const numWeeks = weeks ?? config.defaultWeeks;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const params = weeks ? `?${config.weeksParam}=${weeks}` : "";
        const response = await fetch(`${config.endpoint}${params}`);
        if (!response.ok) {
          const failure = (await response.json()) as FeedError;
          throw new Error(failure.error || config.fallbackError);
        }
        setData((await response.json()) as ContributionsFeed);
      } catch (error) {
        console.error(error);
      }
    };

    void fetchData();
  }, [weeks]);

  if (!data) {
    return (
      <div className="w-full h-full flex flex-col mt-auto">
        {renderGrid(numWeeks, () => config.emptyColor)}
        <div className="grid grid-cols-2 font-pixel-circle font-bold">
          <div className="p-4 border-[#1C1C21] border-r">{config.label}</div>
          <div className="p-4">&nbsp;</div>
        </div>
      </div>
    );
  }

  const contributionMap = new Map(data.contributions.map((c) => [c.date, c]));

  const currentDate = new Date(data.calendarStart);
  const dow = currentDate.getUTCDay();
  if (dow !== 0) {
    currentDate.setUTCDate(
      currentDate.getUTCDate() + (config.daysPerWeek - dow),
    );
  }

  const grid: (string | undefined)[][] = [];
  while (grid.length < numWeeks) {
    const week: (string | undefined)[] = [];
    for (let day = 0; day < config.daysPerWeek; day++) {
      const dateStr = currentDate.toISOString().split("T")[0] ?? "";
      const rawColor = contributionMap.get(dateStr)?.color;
      week.push(
        rawColor?.toLowerCase() === config.githubEmptyColor
          ? config.emptyColor
          : rawColor,
      );
      currentDate.setUTCDate(currentDate.getUTCDate() + 1);
    }
    grid.push(week);
  }

  return (
    <div className="w-full h-full flex flex-col mt-auto">
      {renderGrid(numWeeks, (w, d) => grid[w]?.[d])}
      <div className="grid grid-cols-2 font-pixel-circle font-bold">
        <div className="p-4 border-[#1C1C21] border-r">
          {data.totalContributions} {config.label}
        </div>
        <Link className="p-4" href={config.profileUrl} target="_blank">
          @{data.username}
        </Link>
      </div>
    </div>
  );
}
