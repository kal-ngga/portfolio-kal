export type RoleTrack = "all" | "swe" | "data" | "ea";

export interface RoleMeta {
  id: RoleTrack;
  label: string;
  shortLabel: string;
  trackName: string;
  cvPath: string;
  cvButtonLabel: string;
  cvFilename: string;
}

export interface CvDocument {
  role: Exclude<RoleTrack, "all">;
  title: string;
  trackCode: string;
  path: string;
  filename: string;
}

export const CV_DOCUMENTS: readonly CvDocument[] = [
  {
    role: "swe",
    title: "Software Engineering & Cloud",
    trackCode: "SWE",
    path: "/cv/Kalingga-CV-SWE.pdf",
    filename: "Kalingga-CV-SWE.pdf",
  },
  {
    role: "data",
    title: "Data Analytics, BI & AI",
    trackCode: "Data & AI",
    path: "/cv/Kalingga-CV-Data.pdf",
    filename: "Kalingga-CV-Data.pdf",
  },
  {
    role: "ea",
    title: "System Analyst, EA & PM",
    trackCode: "Systems & EA",
    path: "/cv/Kalingga-CV-System-Analyst-PM.pdf",
    filename: "Kalingga-CV-System-Analyst-PM.pdf",
  },
] as const;

export const ROLE_OPTIONS: readonly RoleMeta[] = [
  {
    id: "all",
    label: "All",
    shortLabel: "All",
    trackName: "Full Portfolio",
    cvPath: "/cv/Kalingga-CV-SWE.pdf",
    cvButtonLabel: "Download CV",
    cvFilename: "Kalingga-CV-SWE.pdf",
  },
  {
    id: "swe",
    label: "Software",
    shortLabel: "Software",
    trackName: "Software Engineering & Cloud",
    cvPath: "/cv/Kalingga-CV-SWE.pdf",
    cvButtonLabel: "Download SWE CV",
    cvFilename: "Kalingga-CV-SWE.pdf",
  },
  {
    id: "data",
    label: "Data & AI",
    shortLabel: "Data & AI",
    trackName: "Data Analytics, BI & AI Engineering",
    cvPath: "/cv/Kalingga-CV-Data.pdf",
    cvButtonLabel: "Download Data CV",
    cvFilename: "Kalingga-CV-Data.pdf",
  },
  {
    id: "ea",
    label: "Systems & EA",
    shortLabel: "Systems & EA",
    trackName: "Systems Analysis & Enterprise Architecture",
    cvPath: "/cv/Kalingga-CV-System-Analyst-PM.pdf",
    cvButtonLabel: "Download EA CV",
    cvFilename: "Kalingga-CV-System-Analyst-PM.pdf",
  },
] as const;

export function parseRole(value?: string | string[] | null): RoleTrack {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) return "all";
  const normalized = raw.toLowerCase().trim();
  if (
    normalized === "all" ||
    normalized === "swe" ||
    normalized === "data" ||
    normalized === "ea"
  ) {
    return normalized;
  }
  return "all";
}

export function getRoleMeta(role: RoleTrack): RoleMeta {
  return ROLE_OPTIONS.find((item) => item.id === role) ?? ROLE_OPTIONS[0];
}
