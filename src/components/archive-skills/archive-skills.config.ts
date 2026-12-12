export const ARCHIVE_SKILLS_CONFIG = {
  email: "liamgrantdev@gmail.com",
  sectionId: "about",
  tooltipMs: 2000,
  copiedLabel: "Email copied to clipboard!",
  copyErrorLabel: "Failed to copy email: ",
  contributionWeeks: 12,
  image: { width: 1000, height: 500 },
  /** cards are full width below lg, a third of the row from lg up */
  imageSizes: "(max-width: 1024px) 100vw, 33vw",
  cards: [
    {
      image: "/full-stack.png",
      alt: "Australia Map",
      title: "Full-Stack Developer",
      body: "I'm a full-stack developer with a focus on speed, security, maintainability and modern architecture.",
    },
    {
      image: "/learning.png",
      alt: "Learning image",
      title: "Continuous Learning",
      body: "I'm always exploring new technologies and methodologies to enhance my development workflow.",
    },
    {
      image: "/australia.png",
      alt: "Australia Map",
      title: "Based in Australia",
      body: "I'm based in the Gold Coast in Queensland, but am open to remote work Australia-wide.",
    },
  ],
} as const;
