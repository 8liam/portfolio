export const HERO_STATS_CONFIG = {
  label: "Activity summary",
  locale: "en-AU",
  place: "Gold Coast",
  period: "past year",
  today: "Today",
  quiet: "nothing yet",
  className: {
    root: "grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[#2a2a2a] px-5 py-6 font-mono text-xs uppercase tracking-wider text-[#8c8c8c] max-lg:order-3 lg:pointer-events-none lg:absolute lg:inset-0 lg:block lg:border-0 lg:p-0",
    item: "flex flex-col gap-1 lg:pointer-events-auto lg:absolute",
    dot: "mr-2 inline-block size-1.5 animate-pulse rounded-full bg-[#7ee787]",
    value: "text-sm normal-case tracking-normal text-[#ededed]",
    corner: {
      topLeft: "lg:left-8 lg:top-7",
      topRight: "lg:right-8 lg:top-7 lg:items-end lg:text-right",
      bottomLeft: "lg:bottom-7 lg:left-8",
      bottomRight: "lg:bottom-7 lg:right-8 lg:items-end lg:text-right",
    },
  },
} as const;
