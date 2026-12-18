import projectIndex from "@/content/projects/index.json";

export type ProjectStatus = "Concept demo" | "In progress" | "Open source" | "Exploration";
export type Project = {
  slug: string;
  name: string;
  shortDescription: string;
  overview: string;
  category: string;
  status: ProjectStatus;
  stack: string[];
  artwork: "trace" | "atlas" | "lab";
  sample: boolean;
  problem: string;
  approach: string[];
  architecture: { label: string; detail: string }[];
  repositoryUrl?: string;
  demoUrl?: string;
};

/** Structured project data lives in content/projects/index.json. Current entries are illustrative. */
export const projects = projectIndex as Project[];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
