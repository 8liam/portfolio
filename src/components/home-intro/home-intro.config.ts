export const HOME_INTRO_CONFIG = {
  headline: "I work with agents.",
  srPrefix: "Liam Grant: ",
  tagline: "Software engineer, Gold Coast.",
  email: "liamgrantdev@gmail.com",
  className: {
    root: "flex flex-col items-center px-5 pb-10 pt-8 text-center lg:items-start lg:px-12 lg:py-0 lg:text-left",
    headline:
      "text-[clamp(34px,8vw,56px)] font-semibold leading-[1.05] tracking-[-0.035em] text-[#ededed] lg:text-[clamp(44px,5vw,80px)]",
    row: "mt-5 flex flex-col items-center gap-3 lg:items-start",
    tagline: "text-base text-[#8c8c8c]",
    email:
      "border-b border-[#8c8c8c] pb-0.5 font-mono text-sm text-[#ededed] hover:border-[#ededed]",
  },
} as const;
