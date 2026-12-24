import type { RoleTrack } from "@/lib/roles";

export interface RoleHeroCopy {
  subtitle: string;
  statement: string;
}

export interface ConsolidatedExperience {
  id: string;
  period: string;
  role: string;
  organization: string;
  logoKey: "telkom" | "ibm";
  summary: string;
  tracks: readonly Exclude<RoleTrack, "all">[];
}

export interface StackRow {
  id: string;
  category: string;
  primaryTrack: Exclude<RoleTrack, "all">;
  items: readonly string[];
}

export const PROFILE_IDENTITY = {
  fullName: "Kalingga Rafif Danisworo K",
  shortName: "Kalingga Rafif",
  location: "Jakarta, Indonesia",
  updatedLabel: "Updated Dec 2026",
  degree: "B.Sc. in Information Systems",
  institution: "Telkom University Jakarta",
  educationPeriod: "2024 – Present",
  email: "kalingga.rdk246@gmail.com",
  phone: "+62 811 1602 406",
  github: "https://github.com/kal-ngga",
  linkedin: "https://www.linkedin.com/in/kalinggarafif/",
} as const;

export const ROLE_HERO_COPY: Record<RoleTrack, RoleHeroCopy> = {
  all: {
    subtitle: "Information Systems Undergraduate · Software, Data & Enterprise Systems",
    statement:
      "Building full-stack web platforms, PostgreSQL data warehouses, PyTorch vision models, and TOGAF enterprise architectures at Telkom University Jakarta.",
  },
  swe: {
    subtitle: "Software Engineering & Cloud Infrastructure Track",
    statement:
      "Shipping Laravel 12 + React/Inertia platforms, Midtrans payment webhook pipelines, and load-balanced Ubuntu + Azure + TiDB Cloud deployments.",
  },
  data: {
    subtitle: "Data Analytics, BI & AI Engineering Track",
    statement:
      "Engineering PostgreSQL Star Schema warehouses (119,390 bookings + 4 APIs), leak-free ML models, and explainable ResNet18 classifiers with Grad-CAM.",
  },
  ea: {
    subtitle: "Systems Analysis & Enterprise Architecture Track",
    statement:
      "Modeling TOGAF/ArchiMate synchronization architectures for 3T regions and leading Stanford Data Governance maturity assessments across 4 compliance frameworks.",
  },
};

export const CONSOLIDATED_EXPERIENCE: readonly ConsolidatedExperience[] = [
  {
    id: "ta-apsi-paw",
    period: "2025 – 2026",
    role: "Teaching Assistant — Systems Analysis (APSI) & Web Dev (PAW)",
    organization: "Telkom University Jakarta",
    logoKey: "telkom",
    summary:
      "Guided undergraduate cohorts in requirements engineering, UML/process modeling, full-stack MVC architecture, and frontend-backend integration.",
    tracks: ["swe", "ea"],
  },
  {
    id: "ta-db-algo",
    period: "Oct – Dec 2025",
    role: "Lab Assistant — Database Systems & Algorithm Programming",
    organization: "Telkom University Jakarta",
    logoKey: "telkom",
    summary:
      "Assisted practical lab sessions and reviewed SQL queries, schema normalization, coding logic, and structured problem-solving.",
    tracks: ["data", "swe", "ea"],
  },
  {
    id: "edu-telkom",
    period: "2024 – Present",
    role: "B.Sc. in Information Systems",
    organization: "Telkom University Jakarta",
    logoKey: "telkom",
    summary:
      "Coursework spanning software engineering, relational databases & data warehousing, machine learning, and enterprise architecture governance.",
    tracks: ["swe", "data", "ea"],
  },
  {
    id: "cert-ibm",
    period: "Jun 2026",
    role: "Machine Learning with Python",
    organization: "IBM x Coursera",
    logoKey: "ibm",
    summary:
      "Covered supervised and unsupervised learning, regression, classification, K-Means clustering, cross-validation, and model evaluation.",
    tracks: ["data"],
  },
];

export const STACK_SUMMARY: readonly StackRow[] = [
  {
    id: "stack-swe",
    category: "Software & Cloud",
    primaryTrack: "swe",
    items: [
      "Laravel 12",
      "React 18",
      "Inertia.js",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Nginx",
      "PHP 8.3-FPM",
      "Azure Load Balancer",
      "TiDB Cloud",
      "Midtrans Snap API",
    ],
  },
  {
    id: "stack-data",
    category: "Data & AI",
    primaryTrack: "data",
    items: [
      "PostgreSQL (stg/dw)",
      "Pentaho PDI",
      "Python",
      "PyTorch",
      "ResNet18",
      "Grad-CAM",
      "Scikit-learn",
      "NLP",
      "Streamlit",
      "Looker Studio",
      "MySQL",
    ],
  },
  {
    id: "stack-ea",
    category: "Systems & Governance",
    primaryTrack: "ea",
    items: [
      "TOGAF",
      "ArchiMate",
      "Visual Paradigm",
      "Stanford DGMM",
      "DAMA-DMBOK",
      "COBIT",
      "ITIL",
      "ISO 27001",
      "UU PDP",
      "Oracle",
      "NeutraDC",
    ],
  },
];
