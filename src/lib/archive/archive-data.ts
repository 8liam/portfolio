import journeyJson from "@/data/journey.json";
import languagesJson from "@/data/languages.json";
import projectsJson from "@/data/projects.json";

import type {
  JourneyData,
  LanguagesData,
  ProjectsData,
} from "./archive-data.types";

export const journeyData: JourneyData = journeyJson;
export const projectsData: ProjectsData = projectsJson;
export const languagesData: LanguagesData = languagesJson;
