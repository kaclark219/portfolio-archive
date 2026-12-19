import type { Project } from "./types";
import { projects } from "./projects";

/** Non-selected technical/creative work, newest → oldest. */
export const archiveProjects: Project[] = projects
  .filter((project) => project.category === "archive")
  .slice()
  .sort((a, b) => (b.sortDate ?? 0) - (a.sortDate ?? 0));
