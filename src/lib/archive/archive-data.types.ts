export type JourneyExperience = {
  id: number;
  company: string;
  position: string;
  duration: string;
  logo: string;
  logoAlt: string;
  description: string;
  current: boolean;
  education?: boolean;
  points: readonly string[];
};

export type JourneyData = {
  title: string;
  experiences: readonly JourneyExperience[];
};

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

export type Language = {
  id: number;
  name: string;
  logo: string;
  logoAlt: string;
};

export type LanguagesData = {
  title: string;
  languages: readonly Language[];
};
