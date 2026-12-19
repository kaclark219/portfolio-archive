export type LinkRef = {
  label: string;
  href: string;
  external?: boolean;
};

/** Project displays must use one of the supplied physical-media overlays. */
export type ProjectDisplay = "cd" | "ds" | "cassette" | "gba" | "gameboy";

export type Project = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  role: string;
  /** Display date inside collectibles, e.g. "July-Aug. 2026" */
  year: string;
  /** Numeric sort key for reverse-chrono shelves (YYYYMM) */
  sortDate?: number;
  technologies: string[];
  category: "selected" | "archive";
  display: ProjectDisplay;
  accent: "red" | "blue" | "green";
  image?: string;
  /** Fixed editorial tilt so the collection stays consistent across visits. */
  rotation?: number;
  status?: "coming-soon";
  links: LinkRef[];
  caseStudy?: {
    overview?: string;
    problem?: string;
    contributions?: string[];
    architecture?: string;
    challenges?: string[];
    outcomes?: string[];
    gallery?: { src: string; alt: string; caption?: string }[];
  };
};

export type ArchiveItem = {
  id: string;
  title: string;
  kind: "polaroid" | "card" | "cd" | "ticket" | "sticker" | "note";
  blurb: string;
  year?: string;
  image?: string;
  accent: "red" | "blue" | "green";
  rotation?: number;
  href?: string;
};

export type CurrentlyItem = {
  id: string;
  label: "Listening" | "Playing" | "Reading" | "Learning" | "Building" | "Watching" | "(Re)watching";
  value: string;
  detail?: string;
  accent: "red" | "blue" | "green";
  image?: string;
};
