export type ArchiveProject = {
  id: number;
  name: string;
  tagline: string;
  description: string;
  languages: readonly string[];
  githubURL?: string;
  githubURLTitle?: string;
  url?: string;
  urlTitle?: string;
  image?: string;
  imageAlt?: string;
  logo?: string;
  logoAlt?: string;
};

export type ProjectsData = {
  title: string;
  projects: readonly ArchiveProject[];
};
