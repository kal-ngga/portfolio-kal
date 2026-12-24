import type { RoleTrack } from "@/lib/roles";

export type ProjectTrack = Exclude<RoleTrack, "all">;

export interface ArchitectureDecision {
  title: string;
  decision: string;
  tradeoff: string;
}

export interface AnatomyItem {
  number: string;
  label: string;
  detail: string;
}

export interface VisualMetricConfig {
  eyebrow: string;
  headline: string;
  caption: string;
  kind: "blocks" | "progress" | "counters";
  filledBlocks?: number;
  totalBlocks?: number;
  blockLabel?: string;
  progressFrom?: number;
  progressTo?: number;
  progressLabel?: string;
  counters?: readonly { value: string; label: string }[];
}

export interface ProjectRecord {
  index: string;
  slug: string;
  name: string;
  shortName: string;
  wordmark: string;
  track: ProjectTrack;
  trackLabel: string;
  themeColor: string;
  role: string;
  year: string;
  timeline: string;
  slashMeta: string;
  keyMetric: string;
  shortMetric: string;
  stack: readonly string[];
  repoUrl?: string;
  liveUrl?: string;
  summary: string;
  impactQuote: string;
  visualMetric: VisualMetricConfig;
  anatomyItems: readonly AnatomyItem[];
  hasArchitectureDiagram: boolean;
  hasMlInspector: boolean;
  adr: {
    problem: string;
    constraints: readonly string[];
    decisions: readonly ArchitectureDecision[];
    results: readonly string[];
    deliverables: readonly string[];
  };
}

export const PROJECTS: readonly ProjectRecord[] = [
  {
    index: "01",
    slug: "voluntree",
    name: "Voluntree — Event Volunteer Web Platform",
    shortName: "Voluntree",
    wordmark: "VOLUNTREE",
    track: "swe",
    trackLabel: "Software",
    themeColor: "#0055FF",
    role: "Full-Stack Engineer",
    year: "2026",
    timeline: "May 2026",
    slashMeta: "May 2026  /  Full-Stack Web  /  Midtrans Webhook + 3-Role RBAC",
    keyMetric: "Real-time Midtrans webhook settlement + 3-role RBAC architecture",
    shortMetric: "3-Role RBAC + Auto Webhook",
    stack: [
      "Laravel 12",
      "React 18",
      "Inertia.js",
      "Tailwind CSS",
      "Midtrans Snap API",
      "Ngrok",
    ],
    summary:
      "Multi-role volunteer recruitment platform with automated Midtrans Snap webhook settlement and payment-gated applicant workflows.",
    impactQuote:
      "Gating applicant review strictly on server-to-server Midtrans webhooks eliminated manual transfer checks while isolating Admin, Event Organizer, and Volunteer permissions cleanly.",
    visualMetric: {
      eyebrow: "System Architecture Scope",
      headline: "3 isolated RBAC roles backed by automated settlement verification",
      caption:
        "Supports GoPay, QRIS, and bank transfers via Midtrans Snap Token with server-side webhook state transitions.",
      kind: "counters",
      counters: [
        { value: "3", label: "Isolated RBAC Roles" },
        { value: "3+", label: "Payment Rails (QRIS/GoPay/VA)" },
        { value: "0", label: "Manual Transfer Audits" },
      ],
    },
    anatomyItems: [
      {
        number: "01",
        label: "React 18 + Inertia.js Client",
        detail:
          "Delivers SPA navigation and role-specific dashboards without duplicating REST token authentication.",
      },
      {
        number: "02",
        label: "Laravel 12 RBAC Middleware",
        detail:
          "Enforces strict route and resource boundaries across Admin, Event Organizer, and Volunteer roles.",
      },
      {
        number: "03",
        label: "Midtrans Snap & Webhook Settlement",
        detail:
          "Mints Snap Tokens server-side and verifies payment completion asynchronously via signed webhooks.",
      },
      {
        number: "04",
        label: "Payment-Gated Applicant Pipeline",
        detail:
          "Unlocks CV/portfolio review and `storage:link` document access only after verified settlement.",
      },
    ],
    hasArchitectureDiagram: true,
    hasMlInspector: false,
    adr: {
      problem:
        "Event organizers manually verified volunteer registration transfers across chat apps and spreadsheets, causing delayed applicant approval, broken CV attachments, and unauthorized access across admin, organizer, and volunteer views.",
      constraints: [
        "Support 3 strictly isolated roles: Admin, Event Organizer, and Volunteer.",
        "Handle Indonesian payment rails (GoPay, QRIS, bank transfer) with zero manual reconciliation.",
        "Restrict applicant review and CV/portfolio access until payment settlement is verified server-side.",
      ],
      decisions: [
        {
          title: "Inertia.js Monolith over Decoupled REST SPA",
          decision:
            "Paired Laravel 12 with React 18 via Inertia.js instead of maintaining separate OAuth/JWT token flows.",
          tradeoff:
            "Faster full-stack delivery and native session/CSRF security, at the cost of tighter coupling to Laravel routing.",
        },
        {
          title: "Webhook-Driven Payment Gating",
          decision:
            "Gated applicant status transitions exclusively on Midtrans server-to-server webhook callbacks rather than client-side redirect callbacks.",
          tradeoff:
            "Prevents spoofed payment completions and handles abandoned browser tabs cleanly; requires Ngrok tunneling during local verification.",
        },
      ],
      results: [
        "Delivered 3-role RBAC dashboards (Admin, Event Organizer, Volunteer) with isolated route middleware.",
        "Automated GoPay, QRIS, and bank transfer settlement verification via Midtrans Snap webhooks.",
        "Streamlined applicant tracking with payment-gated CV/portfolio review and `storage:link` file serving.",
      ],
      deliverables: [
        "Laravel 12 + React 18 + Inertia.js Web Application",
        "Midtrans Snap API & Webhook Verification Handler",
        "Payment-Gated Applicant Review & File Storage Module",
      ],
    },
  },
  {
    index: "02",
    slug: "hotel-dwbi",
    name: "Hotel Booking Demand — Data Warehouse & BI",
    shortName: "Hotel Booking DWBI",
    wordmark: "HOTEL DWBI",
    track: "data",
    trackLabel: "Data & AI",
    themeColor: "#0B4F9C",
    role: "Data Engineer & BI Developer",
    year: "2026",
    timeline: "Dec 2026",
    slashMeta: "Dec 2026  /  Data Warehouse & BI  /  119,390 Records + 4 APIs",
    keyMetric: "119,390 booking records + 4 external APIs → PostgreSQL Star Schema",
    shortMetric: "119,390 Records · 4 APIs",
    stack: [
      "PostgreSQL",
      "Pentaho PDI",
      "Python",
      "Scikit-learn",
      "Streamlit",
      "Looker Studio",
      "Open-Meteo",
      "Frankfurter",
      "Nager.Date",
    ],
    summary:
      "Hospitality Star Schema data warehouse integrating 119,390 bookings with weather, FX, holiday, and country APIs to power ML cancellation prediction and Looker Studio BI.",
    impactQuote:
      "Separating raw staging (`stg`) from conformed Star Schema tables (`dw`) with automated Pentaho PDI reconciliation turned 119,390 noisy bookings into leak-free ML features and executive KPIs.",
    visualMetric: {
      eyebrow: "Warehouse Ingestion & Analytical Scale",
      headline: "119,390 hotel bookings enriched with 4 external data sources",
      caption:
        "Orchestrated via Pentaho PDI into PostgreSQL Star Schema powering a 4-page Balanced Scorecard dashboard and Python ML.",
      kind: "counters",
      counters: [
        { value: "119,390", label: "Booking Records" },
        { value: "4", label: "External APIs & Ref" },
        { value: "4", label: "Looker Studio Pages" },
      ],
    },
    anatomyItems: [
      {
        number: "01",
        label: "Multi-Source API & CSV Ingestion",
        detail:
          "Extracts Kaggle booking logs alongside Open-Meteo weather, Frankfurter FX rates, Nager.Date holidays, and Country CSV.",
      },
      {
        number: "02",
        label: "Pentaho PDI ETL & Reconciliation",
        detail:
          "Runs data cleansing, surrogate key lookups, and automated row-count reconciliation between source and target.",
      },
      {
        number: "03",
        label: "PostgreSQL Staging -> DW Star Schema",
        detail:
          "Isolates raw `stg` landings from conformed dimension and fact tables in `dw` for fast BI slicing.",
      },
      {
        number: "04",
        label: "Leak-Free ML & Balanced Scorecard BI",
        detail:
          "Feeds chronological Scikit-learn/Streamlit cancellation prediction (`is_canceled`) and a 4-page Looker Studio dashboard.",
      },
    ],
    hasArchitectureDiagram: true,
    hasMlInspector: false,
    adr: {
      problem:
        "Raw hotel booking logs lack external macroeconomic, weather, and holiday context needed to explain revenue volatility and high booking cancellation rates.",
      constraints: [
        "Ingest and cleanse 119,390 historical bookings alongside 4 heterogeneous external data sources.",
        "Enforce referential integrity, surrogate keys, and automated row-count/metric reconciliation.",
        "Prevent temporal data leakage when training cancellation prediction (`is_canceled`) models.",
      ],
      decisions: [
        {
          title: "Two-Layer PostgreSQL Architecture (`stg` -> `dw`)",
          decision:
            "Isolated raw staging tables from the conformed Star Schema with surrogate key lookups in Pentaho PDI.",
          tradeoff:
            "Increases ETL transformation steps, but guarantees reproducible data quality audits and fast BI aggregations.",
        },
        {
          title: "Leak-Free Time-Based ML Split",
          decision:
            "Used chronological train/test splits and stripped post-booking leakage features (`reservation_status`) when predicting `is_canceled`.",
          tradeoff:
            "Produces lower—but operationally honest—validation scores compared to naive random splits.",
        },
      ],
      results: [
        "Integrated 119,390 booking records with 4 external APIs/reference sources into a reconciled PostgreSQL Star Schema.",
        "Automated data cleansing, surrogate key lookups, and data quality reconciliation checks in Pentaho PDI.",
        "Defined Financial & Customer Balanced Scorecard KPIs across a 4-page Looker Studio dashboard and deployed a leak-free cancellation prediction workflow in Python/Streamlit.",
      ],
      deliverables: [
        "PostgreSQL `stg` & `dw` Star Schema DDL",
        "Pentaho PDI ETL Jobs & Reconciliation Checks",
        "Leak-Free Cancellation ML Model (Python/Streamlit)",
        "4-Page Looker Studio Balanced Scorecard Dashboard",
      ],
    },
  },
  {
    index: "03",
    slug: "waste-classifier",
    name: "Waste Classifier — Deep Learning Image Classification",
    shortName: "Waste Classifier",
    wordmark: "WASTE VISION",
    track: "data",
    trackLabel: "Data & AI",
    themeColor: "#0F5C6E",
    role: "Machine Learning Engineer",
    year: "2026",
    timeline: "May–Jun 2026",
    slashMeta: "May–Jun 2026  /  PyTorch Vision  /  90.79% Test · -53% Errors",
    keyMetric: "62.53% → 90.79% test accuracy (-53% errors); Trash recall 20% → 75%",
    shortMetric: "90.79% Test · -53% Errors",
    stack: ["PyTorch", "ResNet18", "Transfer Learning", "Grad-CAM", "Python"],
    summary:
      "6-class PyTorch waste classifier systematically refined across 3 iterations, cutting total errors by 53% and lifting minority 'trash' recall from 20% to 75%.",
    impactQuote:
      "Unfreezing ResNet18 `layer3`/`layer4` with discriminative learning rates and inverse-frequency class weighting cut total test errors by 53% and lifted minority 'trash' F1 from 0.32 to 0.81.",
    visualMetric: {
      eyebrow: "Controlled 3-Iteration Error Reduction",
      headline: "53% fewer classification errors & Trash Recall 20% → 75%",
      caption:
        "Each block represents 10% of baseline test errors eliminated between SimpleCNN (62.53%) and Fine-Tuned ResNet18 (90.79%).",
      kind: "blocks",
      filledBlocks: 5,
      totalBlocks: 10,
      blockLabel: "53% total error reduction achieved",
      progressFrom: 20,
      progressTo: 75,
      progressLabel: "Minority 'trash' class recall (F1: 0.32 -> 0.81)",
    },
    anatomyItems: [
      {
        number: "01",
        label: "SimpleCNN Baseline (62.53% Test)",
        detail:
          "Established a clean 6-class benchmark across cardboard, glass, metal, paper, plastic, and trash.",
      },
      {
        number: "02",
        label: "Frozen ResNet18 Transfer (78.36% Val)",
        detail:
          "Replaced custom convolutions with pretrained ImageNet features while holding backbone weights fixed.",
      },
      {
        number: "03",
        label: "Fine-Tuned layer3/4 + Class Weighting",
        detail:
          "Applied discriminative learning rates and inverse-frequency loss weights, reaching 92.35% val and 90.79% test.",
      },
      {
        number: "04",
        label: "Grad-CAM Error Diagnostics",
        detail:
          "Localized spatial saliency maps revealing reflective-surface confusion between glass and metal.",
      },
    ],
    hasArchitectureDiagram: false,
    hasMlInspector: true,
    adr: {
      problem:
        "A baseline custom CNN struggled to separate 6 recyclable waste classes (cardboard, glass, metal, paper, plastic, trash) and severely underperformed on the underrepresented 'trash' class (20% recall).",
      constraints: [
        "Handle severe class imbalance without discarding real training samples.",
        "Diagnose physical visual failure modes instead of treating misclassification as a black box.",
        "Maintain reproducible evaluation metrics across validation and held-out test sets.",
      ],
      decisions: [
        {
          title: "Selective Unfreezing (`layer3`/`layer4`) with Discriminative LR",
          decision:
            "Fine-tuned deeper ResNet18 semantic blocks at lower learning rates while keeping early edge detectors frozen.",
          tradeoff:
            "Preserves low-level visual priors and prevents overfitting on a mid-sized dataset, cutting total test errors by 53%.",
        },
        {
          title: "Inverse-Frequency Class Weighting in CrossEntropyLoss",
          decision:
            "Penalized minority-class errors proportionally to inverse class frequency rather than oversampling duplicates.",
          tradeoff:
            "Lifted minority 'trash' recall from 20% to 75% (F1: 0.32 -> 0.81) with minimal precision trade-off on majority classes.",
        },
      ],
      results: [
        "Improved test accuracy from 62.53% (SimpleCNN) to 90.79% (Fine-Tuned ResNet18), achieving a 53% total error reduction.",
        "Increased validation accuracy from 78.36% (Frozen ResNet18) to 92.35% via selective `layer3`/`layer4` fine-tuning.",
        "Boosted minority 'trash' class recall from 20% to 75% and F1-score from 0.32 to 0.81.",
        "Uncovered reflective-surface confusion between glass and metal through Grad-CAM saliency analysis.",
      ],
      deliverables: [
        "3-Iteration PyTorch Training & Evaluation Suite",
        "Fine-Tuned ResNet18 Model Weights & Metrics Report",
        "Grad-CAM Failure Mode Diagnostic Notebook",
      ],
    },
  },
  {
    index: "04",
    slug: "ditjenpas-togaf",
    name: "Enterprise Architecture (TOGAF) — Ditjenpas",
    shortName: "Ditjenpas TOGAF EA",
    wordmark: "DITJENPAS EA",
    track: "ea",
    trackLabel: "Systems & EA",
    themeColor: "#0044CC",
    role: "Enterprise Architecture Modeler",
    year: "2026",
    timeline: "2026",
    slashMeta: "2026  /  TOGAF & ArchiMate  /  3T Regional Data Sync",
    keyMetric: "End-to-end TOGAF Data & Business Architecture across 3T regions",
    shortMetric: "TOGAF · 3T Regional Sync",
    stack: [
      "TOGAF",
      "ArchiMate",
      "Visual Paradigm",
      "Enterprise Data Synchronization",
    ],
    summary:
      "TOGAF & ArchiMate enterprise architecture modeling for Ditjenpas, designing Chapter VII resilient data synchronization between 3T regional offices and central Pusdatin servers.",
    impactQuote:
      "Designing local-first capture with asynchronous regional-to-central sync lets UPT and Kanwil offices in 3T areas operate uninterrupted during WAN outages without sacrificing Pusdatin consistency.",
    visualMetric: {
      eyebrow: "Cross-Regional Enterprise Scope",
      headline: "3-tier national synchronization from 3T UPT offices to Pusdatin",
      caption:
        "Modeled in Visual Paradigm using TOGAF ADM and ArchiMate with strict cross-chapter traceability.",
      kind: "counters",
      counters: [
        { value: "3-Tier", label: "UPT -> Kanwil -> Pusdatin" },
        { value: "Ch. VII", label: "Data Sync Architecture" },
        { value: "100%", label: "Cross-Chapter Traceability" },
      ],
    },
    anatomyItems: [
      {
        number: "01",
        label: "Regional UPT Nodes (3T Areas)",
        detail:
          "Captures operational records locally to remain resilient under intermittent frontier-region WAN links.",
      },
      {
        number: "02",
        label: "Kanwil Regional Aggregation",
        detail:
          "Consolidates unit-level telemetry and validates compliance rules before central dispatch.",
      },
      {
        number: "03",
        label: "Store-and-Forward Sync Layer",
        detail:
          "Queues delta payloads with conflict-resolution policies for eventual consistency across unstable links.",
      },
      {
        number: "04",
        label: "Central Pusdatin Servers",
        detail:
          "Maintains the authoritative national repository aligned with TOGAF Business & Application views.",
      },
    ],
    hasArchitectureDiagram: true,
    hasMlInspector: false,
    adr: {
      problem:
        "Correctional regional units (UPT) and regional offices (Kanwil) operating in Indonesia's 3T (frontier, outermost, disadvantaged) areas face intermittent connectivity, causing data drift against central Pusdatin servers.",
      constraints: [
        "Maintain strict cross-chapter logical consistency across Business, Application, Data, and Technology views.",
        "Design data synchronization that tolerates unstable regional links in 3T areas without losing authoritative records.",
        "Model artifacts using standardized TOGAF ADM and ArchiMate notation in Visual Paradigm.",
      ],
      decisions: [
        {
          title: "Asynchronous Regional-to-Central Synchronization Pattern",
          decision:
            "Modeled resilient local-first capture at UPT/Kanwil nodes with scheduled/eventual sync to central Pusdatin servers instead of requiring synchronous live WAN writes.",
          tradeoff:
            "Introduces explicit conflict-resolution rules, while keeping 3T regional operations uninterrupted during WAN outages.",
        },
        {
          title: "Strict Cross-Chapter Traceability in ArchiMate",
          decision:
            "Enforced 1-to-1 naming and relationship consistency across business actors, data entities, and application components.",
          tradeoff:
            "Demanded iterative model audits in Visual Paradigm, eliminating contradictions between architecture chapters.",
        },
      ],
      results: [
        "Delivered end-to-end TOGAF Business and Data Architecture models in ArchiMate / Visual Paradigm.",
        "Architected Chapter VII Data Synchronization connecting regional UPT & Kanwil offices in 3T areas with central Pusdatin servers.",
        "Verified strict cross-chapter logical consistency across all enterprise architecture views.",
      ],
      deliverables: [
        "TOGAF Enterprise Architecture Document & Chapter VII Data Architecture",
        "ArchiMate System & Business Process Models (Visual Paradigm)",
        "3T Regional-to-Pusdatin Data Synchronization Blueprint",
      ],
    },
  },
  {
    index: "05",
    slug: "restaurant-pos-ha",
    name: "High-Availability Restaurant POS Infrastructure",
    shortName: "Restaurant POS HA",
    wordmark: "POS HA CLOUD",
    track: "swe",
    trackLabel: "Software",
    themeColor: "#18212F",
    role: "Cloud & Deployment Engineer",
    year: "2026",
    timeline: "Dec 2026",
    slashMeta: "Dec 2026  /  Cloud HA  /  2-VM Azure LB + TiDB Cloud",
    keyMetric: "Active-Active 2-VM load-balanced deployment verified with stress-ng",
    shortMetric: "2-VM Active-Active + TiDB",
    stack: [
      "Laravel",
      "Nginx",
      "PHP 8.3-FPM",
      "Ubuntu VMs",
      "Azure Load Balancer",
      "TiDB Cloud",
      "stress-ng",
    ],
    summary:
      "Distributed Laravel POS deployment across dual Ubuntu VMs behind Azure Load Balancer with managed TiDB Cloud, load-verified via stress-ng.",
    impactQuote:
      "Decoupling stateless Nginx + PHP 8.3-FPM nodes behind Azure Load Balancer with managed TiDB Cloud removed single-VM bottlenecks and survived synthetic stress-ng load testing.",
    visualMetric: {
      eyebrow: "High-Availability Cloud Topology",
      headline: "Active-active 2-VM compute tier backed by distributed TiDB Cloud",
      caption:
        "Validated traffic distribution and compute resilience under synthetic load via stress-ng.",
      kind: "counters",
      counters: [
        { value: "2", label: "Active Ubuntu VMs" },
        { value: "L4", label: "Azure Load Balancer" },
        { value: "TiDB", label: "Managed Cloud SQL" },
      ],
    },
    anatomyItems: [
      {
        number: "01",
        label: "Azure Load Balancer (L4)",
        detail:
          "Monitors node health probes and distributes concurrent POS order traffic across both web servers.",
      },
      {
        number: "02",
        label: "pos-ws01 (Ubuntu + Nginx + PHP 8.3-FPM)",
        detail:
          "Primary stateless Laravel POS node tuned for high-concurrency HTTP request handling.",
      },
      {
        number: "03",
        label: "pos-ws02 (Active-Active Peer)",
        detail:
          "Identical twin compute node absorbing peak traffic and maintaining uptime if a peer fails.",
      },
      {
        number: "04",
        label: "Managed TiDB Cloud",
        detail:
          "Provides shared MySQL-compatible transactional persistence preventing split-brain state.",
      },
    ],
    hasArchitectureDiagram: true,
    hasMlInspector: false,
    adr: {
      problem:
        "A single-server restaurant POS deployment creates a single point of failure during peak dining hours; a VM or local database outage halts order intake and billing immediately.",
      constraints: [
        "Eliminate single-VM compute bottlenecks without introducing Kubernetes operational overhead.",
        "Keep session/database state consistent across horizontally scaled application nodes.",
        "Validate failover and load distribution empirically under heavy synthetic load.",
      ],
      decisions: [
        {
          title: "Dual Stateless Ubuntu VMs over Single Vertical Scale-Up",
          decision:
            "Provisioned two identical nodes (`pos-ws01`, `pos-ws02`) behind Azure Load Balancer instead of resizing one VM.",
          tradeoff:
            "Requires synchronized app configuration across nodes, but survives single-node failure and distributes peak request concurrency.",
        },
        {
          title: "Managed TiDB Cloud for Shared State",
          decision:
            "Decoupled relational persistence from local VM disks into managed TiDB Cloud.",
          tradeoff:
            "Adds minor network hop compared to localhost MySQL, while guaranteeing transactional consistency across both POS web servers.",
        },
      ],
      results: [
        "Successfully deployed active-active Laravel POS nodes (`pos-ws01`, `pos-ws02`) running Nginx + PHP 8.3-FPM.",
        "Verified load distribution and node resilience under synthetic CPU/memory pressure using `stress-ng`.",
        "Established consistent shared persistence against managed TiDB Cloud with zero split-brain data writes.",
      ],
      deliverables: [
        "Azure Load Balancer + Dual Ubuntu VM Topology",
        "Nginx & PHP 8.3-FPM Production Configs",
        "stress-ng Load & Failover Verification Report",
      ],
    },
  },
  {
    index: "06",
    slug: "rantainaik",
    name: "RantaiNaik — Full-Stack Web Platform",
    shortName: "RantaiNaik",
    wordmark: "RANTAINAIK",
    track: "swe",
    trackLabel: "Software",
    themeColor: "#1D4ED8",
    role: "Project Manager & Main Developer",
    year: "2026",
    timeline: "2026",
    slashMeta: "2026  /  Full-Stack & AI  /  ~80% Core Delivery",
    keyMetric: "~80% full-stack delivery + custom AI token limit management",
    shortMetric: "~80% Delivery + AI Quota",
    stack: [
      "Full-Stack Web",
      "AI Integration",
      "Git/GitHub",
      "QA Test Case Suite",
    ],
    repoUrl: "https://github.com/PPL-kelA/rantainaik-tubes",
    summary:
      "Full-stack AI-assisted web platform where I coordinated team milestones, authored ~80% of the codebase, and engineered deterministic AI token limit controls.",
    impactQuote:
      "Pairing ~80% hands-on full-stack ownership with server-side AI token quota enforcement kept inference costs bounded and team milestones on schedule.",
    visualMetric: {
      eyebrow: "Implementation Ownership",
      headline: "8 of 10 core full-stack modules authored (~80% delivery)",
      caption:
        "Covered frontend workflows, backend business logic, custom AI token quota guards, and QA test case verification.",
      kind: "blocks",
      filledBlocks: 8,
      totalBlocks: 10,
      blockLabel: "~80% full-stack codebase ownership",
    },
    anatomyItems: [
      {
        number: "01",
        label: "Core Web Application Layer",
        detail:
          "Authored ~80% of frontend and backend application features under a unified component structure.",
      },
      {
        number: "02",
        label: "AI Token Limit Middleware",
        detail:
          "Validates and tracks per-user token budgets server-side prior to dispatching LLM requests.",
      },
      {
        number: "03",
        label: "Git/GitHub Branch Governance",
        detail:
          "Coordinated sprint milestones, pull request standards, and merge consistency across the team.",
      },
      {
        number: "04",
        label: "QA Test Case Suite",
        detail:
          "Verified critical business logic paths and quota boundary conditions before milestone sign-off.",
      },
    ],
    hasArchitectureDiagram: false,
    hasMlInspector: false,
    adr: {
      problem:
        "Unbounded AI feature usage risked exhausting API budgets while multi-developer feature branches needed consistent architectural standards and predictable sprint delivery.",
      constraints: [
        "Deliver core full-stack product milestones under strict academic engineering deadlines.",
        "Prevent runaway LLM API consumption through deterministic per-user/session token limits.",
        "Maintain merge quality across contributors with repeatable QA test cases.",
      ],
      decisions: [
        {
          title: "Server-Side AI Token Limit Management",
          decision:
            "Built custom token quota tracking and request guards in the backend before invoking AI endpoints.",
          tradeoff:
            "Adds lightweight state checks per request, but eliminates unexpected API overages and ensures fair usage.",
        },
        {
          title: "Combined PM & Lead Implementation Ownership",
          decision:
            "Owned core architectural scaffolding (~80% of full-stack code) while coordinating task decomposition and QA verification.",
          tradeoff:
            "Guaranteed architectural cohesion and on-time delivery, requiring disciplined Git review boundaries.",
        },
      ],
      results: [
        "Delivered approximately 80% of the full-stack implementation across frontend, backend, and AI integration.",
        "Shipped custom AI token limit management to bound inference costs deterministically.",
        "Maintained code quality standards, GitHub repository hygiene, and milestone deadlines via QA test suites.",
      ],
      deliverables: [
        "Full-Stack Web Repository (PPL-kelA/rantainaik-tubes)",
        "Custom AI Token Limit Management Module",
        "QA Test Case Suite & Delivery Plan",
      ],
    },
  },
  {
    index: "07",
    slug: "telkom-soe-edm",
    name: "Enterprise Data Management — PT Telkom Indonesia (Divisi SOE Service)",
    shortName: "Telkom SOE Service EDM",
    wordmark: "TELKOM EDM",
    track: "ea",
    trackLabel: "Systems & EA",
    themeColor: "#0A2540",
    role: "Data Architecture Lead (Domain M06)",
    year: "2026",
    timeline: "2026",
    slashMeta: "2026  /  Data Governance  /  Stanford Maturity + 4 Frameworks",
    keyMetric: "Stanford Maturity Assessment + 4-framework compliance mapping",
    shortMetric: "Stanford DGMM · 4 Frameworks",
    stack: [
      "Stanford DGMM",
      "DAMA-DMBOK",
      "COBIT",
      "ITIL",
      "ISO 27001",
      "UU PDP",
      "Oracle",
      "PostgreSQL",
      "NeutraDC",
    ],
    summary:
      "Data Architecture maturity assessment for PT Telkom Indonesia Divisi SOE Service (Domain M06), aligning NIPNAS master data and hybrid cloud with 4 governance frameworks and UU PDP.",
    impactQuote:
      "Consolidating DAMA-DMBOK, COBIT, ITIL, ISO 27001, and UU PDP into one Domain M06 compliance matrix turned qualitative stakeholder interviews into an actionable Telkom 2030 data roadmap.",
    visualMetric: {
      eyebrow: "Governance & Compliance Coverage",
      headline: "4 enterprise frameworks + UU PDP mapped across hybrid infrastructure",
      caption:
        "Assessed Formalization and NIPNAS Master Data across People, Policies, and Capabilities.",
      kind: "counters",
      counters: [
        { value: "4+1", label: "Frameworks + UU PDP" },
        { value: "Ch 1–4", label: "Authored Assessment" },
        { value: "M06", label: "Data Architecture Lead" },
      ],
    },
    anatomyItems: [
      {
        number: "01",
        label: "Stakeholder Interviews & Baseline",
        detail:
          "Collected qualitative governance evidence across People, Policies, and Capabilities.",
      },
      {
        number: "02",
        label: "Stanford DGMM Scoring (NIPNAS)",
        detail:
          "Evaluated Formalization and Master Data maturity specifically for customer NIPNAS estates.",
      },
      {
        number: "03",
        label: "Multi-Framework Compliance Matrix",
        detail:
          "Cross-mapped controls across DAMA-DMBOK, COBIT, ITIL, ISO 27001, and Indonesia's UU PDP.",
      },
      {
        number: "04",
        label: "Telkom 2030 Hybrid Infra Roadmap",
        detail:
          "Aligned Oracle, PostgreSQL, and NeutraDC hybrid deployments with strategic governance targets.",
      },
    ],
    hasArchitectureDiagram: false,
    hasMlInspector: false,
    adr: {
      problem:
        "Enterprise customer master data (NIPNAS) and hybrid infrastructure across Oracle, PostgreSQL, and NeutraDC required formal governance maturity baselines aligned with Telkom 2030 and Indonesia's UU PDP.",
      constraints: [
        "Evaluate maturity objectively across People, Policies, and Capabilities via stakeholder interviews.",
        "Cross-map findings across four enterprise governance/security standards plus national data privacy law.",
        "Align technical recommendations with existing Oracle/PostgreSQL estates and NeutraDC hybrid cloud.",
      ],
      decisions: [
        {
          title: "Stanford DG Maturity Model as Primary Scoring Instrument",
          decision:
            "Evaluated Formalization and Master Data (NIPNAS) through Stanford's People, Policies, and Capabilities dimensions.",
          tradeoff:
            "Requires structured qualitative evidence from stakeholder interviews, yielding concrete maturity gaps instead of generic checklists.",
        },
        {
          title: "Unified Multi-Framework Compliance Matrix",
          decision:
            "Consolidated DAMA-DMBOK, COBIT, ITIL, ISO 27001, and UU PDP controls into one cross-referenced architecture table.",
          tradeoff:
            "Higher upfront mapping effort, eliminating duplicated audit controls for enterprise stakeholders.",
        },
      ],
      results: [
        "Completed Domain M06 maturity assessment for Formalization and Master Data (NIPNAS) grounded in stakeholder interviews.",
        "Produced a 4-framework compliance alignment (DAMA-DMBOK, COBIT, ITIL, ISO 27001) integrated with UU PDP requirements.",
        "Authored Chapters 1–4 aligning Oracle, PostgreSQL, and NeutraDC hybrid infrastructure with Telkom 2030 strategy.",
      ],
      deliverables: [
        "Enterprise Data Management Report (Chapters 1–4)",
        "Stanford Maturity Assessment Scorecard (Domain M06)",
        "Multi-Framework & UU PDP Compliance Matrix",
      ],
    },
  },
  {
    index: "08",
    slug: "careerfit-ai",
    name: "CareerFit AI — CV & Job Description Matching",
    shortName: "CareerFit AI",
    wordmark: "CAREERFIT AI",
    track: "data",
    trackLabel: "Data & AI",
    themeColor: "#2B4C7E",
    role: "AI/ML Developer",
    year: "2026",
    timeline: "May–Jun 2026",
    slashMeta: "May–Jun 2026  /  NLP & API  /  Multi-Factor ATS + Semantic",
    keyMetric: "Multi-factor scoring engine (Skills + ATS Keywords + Semantic Similarity)",
    shortMetric: "3-Factor NLP Scoring",
    stack: [
      "Python",
      "NLP / Semantic Similarity",
      "PDF Parsing",
      "REST API Design",
    ],
    summary:
      "NLP CV-to-Job-Description matching engine combining skill extraction, ATS keyword coverage, and semantic similarity with Canva/Figma PDF edge-case handling.",
    impactQuote:
      "Combining deterministic ATS keyword checks with dense semantic similarity—and auditing multi-column Canva/Figma PDF layouts—produced transparent, actionable skill-gap diagnostics.",
    visualMetric: {
      eyebrow: "Scoring Pipeline Dimensions",
      headline: "3 complementary matching signals unified into a clean REST contract",
      caption:
        "Outputs overall fit score, predicted job domain, missing skill gaps, and concrete CV improvements.",
      kind: "counters",
      counters: [
        { value: "3", label: "Scoring Dimensions" },
        { value: "PDF", label: "Canva/Figma Edge Audit" },
        { value: "REST", label: "Web API Spec" },
      ],
    },
    anatomyItems: [
      {
        number: "01",
        label: "Layout-Aware PDF Ingestion",
        detail:
          "Mitigates multi-column reading-order quirks found in Canva and Figma exported resumes.",
      },
      {
        number: "02",
        label: "Skill & ATS Keyword Extractor",
        detail:
          "Maps explicit technical requirements against parsed CV sections to surface missing competencies.",
      },
      {
        number: "03",
        label: "Semantic Similarity Scorer",
        detail:
          "Captures contextual equivalence beyond rigid string matching for fair domain prediction.",
      },
      {
        number: "04",
        label: "Structured REST Response",
        detail:
          "Returns decomposed scores, predicted role domain, skill gaps, and revision guidance.",
      },
    ],
    hasArchitectureDiagram: false,
    hasMlInspector: false,
    adr: {
      problem:
        "Keyword-only ATS checkers miss semantically equivalent phrasing and break silently on multi-column visual resumes exported from Canva or Figma.",
      constraints: [
        "Produce transparent, decomposed match scores rather than an opaque single number.",
        "Account for real-world PDF layout quirks from design-heavy CV templates.",
        "Expose clean JSON contracts suitable for web frontend integration.",
      ],
      decisions: [
        {
          title: "Composite Scoring over Pure Embedding Cosine Similarity",
          decision:
            "Combined deterministic ATS keyword/skill checks with semantic similarity rather than relying solely on embeddings.",
          tradeoff:
            "Requires maintaining a structured skill taxonomy, but produces explainable skill-gap diagnostics users can act on immediately.",
        },
        {
          title: "PDF Template Edge-Case Analysis",
          decision:
            "Audited text extraction order across Canva and Figma PDF exports to mitigate scrambled multi-column reading order.",
          tradeoff:
            "Added preprocessing heuristics, significantly improving section parsing reliability on designer resumes.",
        },
      ],
      results: [
        "Engineered a multi-factor scoring pipeline integrating Skills, ATS Keywords, and Semantic Similarity.",
        "Automated job-domain classification, skill-gap identification, and concrete CV improvement recommendations.",
        "Documented Canva/Figma PDF parsing failure modes and designed a clean REST API contract for web integration.",
      ],
      deliverables: [
        "Python NLP Multi-Factor Scoring Engine",
        "PDF Parsing Edge-Case Research Notes",
        "REST API Integration Specification",
      ],
    },
  },
  {
    index: "09",
    slug: "project-in",
    name: "Project.in — Portfolio Gallery Website",
    shortName: "Project.in",
    wordmark: "PROJECT.IN",
    track: "swe",
    trackLabel: "Software",
    themeColor: "#1F2937",
    role: "Full-Stack Developer (Faculty Supervisor Collaboration)",
    year: "2026",
    timeline: "Jan 2026",
    slashMeta: "Jan 2026  /  Institutional CMS  /  Laravel + React + MySQL",
    keyMetric: "Institutional portfolio CMS built directly with university lecturer",
    shortMetric: "Institutional CMS · SPA",
    stack: ["Laravel", "React", "Inertia.js", "Tailwind CSS", "MySQL"],
    summary:
      "Institutional academic project showcase CMS built directly with a Telkom University Jakarta faculty supervisor using Laravel, React, Inertia.js, and MySQL.",
    impactQuote:
      "Translating faculty showcase workflows directly into a normalized MySQL taxonomy and Inertia.js SPA replaced scattered slide decks with a unified institutional gallery.",
    visualMetric: {
      eyebrow: "Institutional Delivery",
      headline: "End-to-end gallery CMS built in direct collaboration with faculty",
      caption:
        "Combines responsive gallery browsing, structured categorization, and smooth Inertia.js page transitions.",
      kind: "counters",
      counters: [
        { value: "SPA", label: "Inertia.js Navigation" },
        { value: "MySQL", label: "Normalized Taxonomy" },
        { value: "1:1", label: "Faculty Co-Design" },
      ],
    },
    anatomyItems: [
      {
        number: "01",
        label: "Responsive Gallery Interface",
        detail:
          "Clean Tailwind CSS layout tailored for showcasing student and academic artifacts across devices.",
      },
      {
        number: "02",
        label: "Upload & Categorization Backend",
        detail:
          "Laravel controllers managing structured project submissions, media assets, and category tagging.",
      },
      {
        number: "03",
        label: "Inertia.js SPA Bridge",
        detail:
          "Delivers instant category filtering and transitions without maintaining a separate API codebase.",
      },
      {
        number: "04",
        label: "Normalized MySQL Catalog",
        detail:
          "Models projects, categories, and media cleanly for reliable institutional reporting.",
      },
    ],
    hasArchitectureDiagram: false,
    hasMlInspector: false,
    adr: {
      problem:
        "Academic project showcases were scattered across static slide decks and drives without structured categorization, searchable metadata, or a unified institutional web gallery.",
      constraints: [
        "Translate non-technical faculty supervisor requirements into clear UI workflows and relational schemas.",
        "Provide fast SPA-like browsing for visitors alongside simple upload/categorization tools.",
        "Maintain responsive layouts across desktop and mobile screens.",
      ],
      decisions: [
        {
          title: "Structured MySQL Taxonomy for Academic Projects",
          decision:
            "Normalized project categories and media metadata in MySQL instead of storing unstructured JSON blobs.",
          tradeoff:
            "Requires clean migration discipline, enabling reliable filtering and institutional reporting.",
        },
      ],
      results: [
        "Delivered a responsive institutional portfolio gallery with SPA navigation via Inertia.js.",
        "Implemented content upload, categorization, and relational MySQL storage tailored to faculty requirements.",
        "Collaborated directly with a university lecturer from requirement gathering through deployment.",
      ],
      deliverables: [
        "Laravel + React + Inertia.js Gallery CMS",
        "MySQL Project Categorization Schema",
        "Responsive Institutional Showcase UI",
      ],
    },
  },
];

export function getProjectBySlug(slug: string): ProjectRecord | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getFeaturedAndSupportingProjects(role: RoleTrack): {
  featured: ProjectRecord[];
  supporting: ProjectRecord[];
} {
  if (role === "all") {
    // 4 flagship projects spanning all 3 tracks: Voluntree, Hotel DWBI, Waste Classifier, Ditjenpas TOGAF
    const flagshipSlugs = [
      "voluntree",
      "hotel-dwbi",
      "waste-classifier",
      "ditjenpas-togaf",
    ];
    const featured = flagshipSlugs
      .map((s) => PROJECTS.find((p) => p.slug === s))
      .filter((p): p is ProjectRecord => Boolean(p));
    const supporting = PROJECTS.filter((p) => !flagshipSlugs.includes(p.slug));
    return { featured, supporting };
  }

  const featured = PROJECTS.filter((p) => p.track === role);
  const supporting = PROJECTS.filter((p) => p.track !== role);
  return { featured, supporting };
}
