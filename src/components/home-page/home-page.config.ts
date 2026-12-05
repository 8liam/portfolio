export const HOME_PAGE_CONFIG = {
  className: {
    root: "flex min-h-dvh flex-col bg-[var(--home-ground)] text-[#ededed]",
    hero: "relative flex flex-col border-b border-[#2a2a2a] lg:grid lg:min-h-dvh lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:pb-24",
    intro: "max-lg:order-2 lg:self-center",
    grid: "relative min-h-0 max-lg:order-1 lg:min-h-[calc(100dvh-6rem)]",
  },
} as const;
