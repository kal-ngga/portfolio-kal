export interface DiagramNodeSpec {
  id: string;
  label: string;
  sublabel: string;
  layer: string;
  x: number;
  y: number;
  decisionTitle: string;
  decisionNote: string;
}

export interface DiagramEdgeSpec {
  id: string;
  source: string;
  target: string;
  label?: string;
  animated?: boolean;
}

export interface ArchitectureDiagramSpec {
  slug: string;
  title: string;
  subtitle: string;
  nodes: readonly DiagramNodeSpec[];
  edges: readonly DiagramEdgeSpec[];
}

export const ARCHITECTURE_DIAGRAMS: Record<string, ArchitectureDiagramSpec> = {
  "hotel-dwbi": {
    slug: "hotel-dwbi",
    title: "Hotel Booking DWBI — End-to-End Data Pipeline",
    subtitle: "Click any node to inspect the architecture decision note",
    nodes: [
      {
        id: "sources",
        label: "Source APIs & CSVs",
        sublabel: "Kaggle (119k) · Open-Meteo · Frankfurter · Nager.Date",
        layer: "01 INGESTION",
        x: 20,
        y: 110,
        decisionTitle: "Multi-Source Contextual Enrichment",
        decisionNote:
          "Enriching raw hotel bookings with weather (Open-Meteo), FX rates (Frankfurter), national holidays (Nager.Date), and country metadata explains cancellation spikes that internal logs alone cannot.",
      },
      {
        id: "pentaho",
        label: "Pentaho PDI ETL",
        sublabel: "Cleansing · Surrogate Keys · Reconciliation",
        layer: "02 TRANSFORM",
        x: 290,
        y: 110,
        decisionTitle: "Automated Reconciliation & Surrogate Key Lookups",
        decisionNote:
          "Pentaho PDI standardizes date/currency formats, resolves dimension surrogate keys, and runs automated row-count reconciliation before promoting batches to the analytical warehouse.",
      },
      {
        id: "postgres",
        label: "PostgreSQL (stg -> dw)",
        sublabel: "Conformed Star Schema (Facts & Dims)",
        layer: "03 WAREHOUSE",
        x: 560,
        y: 110,
        decisionTitle: "Two-Layer Staging & Star Schema Isolation",
        decisionNote:
          "Separating `stg` landing tables from the `dw` Star Schema keeps raw audit trails intact while optimizing downstream BI joins and aggregations.",
      },
      {
        id: "ml",
        label: "Python ML & Streamlit",
        sublabel: "Leak-Free Cancellation Prediction (is_canceled)",
        layer: "04 ANALYTICS",
        x: 830,
        y: 35,
        decisionTitle: "Chronological Split Without Leakage",
        decisionNote:
          "Removed post-booking leakage features (`reservation_status`) and enforced time-based splits so cancellation predictions reflect real pre-arrival performance.",
      },
      {
        id: "looker",
        label: "Looker Studio BI",
        sublabel: "4-Page Balanced Scorecard Dashboard",
        layer: "04 BI LAYER",
        x: 830,
        y: 185,
        decisionTitle: "Financial & Customer Balanced Scorecard",
        decisionNote:
          "Reads exclusively from conformed `dw` marts to deliver 4 executive pages covering ADR, cancellation risk, channel mix, and seasonal demand.",
      },
    ],
    edges: [
      { id: "e1", source: "sources", target: "pentaho", label: "Extract", animated: true },
      { id: "e2", source: "pentaho", target: "postgres", label: "Load stg->dw", animated: true },
      { id: "e3", source: "postgres", target: "ml", label: "Features" },
      { id: "e4", source: "postgres", target: "looker", label: "KPIs" },
    ],
  },
  voluntree: {
    slug: "voluntree",
    title: "Voluntree — RBAC & Automated Midtrans Settlement",
    subtitle: "Click any node to inspect the architecture decision note",
    nodes: [
      {
        id: "client",
        label: "React 18 + Inertia Client",
        sublabel: "Admin · Event Organizer · Volunteer Views",
        layer: "01 CLIENT",
        x: 20,
        y: 110,
        decisionTitle: "Inertia.js SPA Monolith",
        decisionNote:
          "Inertia.js pairs React 18 interactivity with Laravel's native session/CSRF security, eliminating separate JWT token refresh plumbing.",
      },
      {
        id: "laravel",
        label: "Laravel 12 RBAC Core",
        sublabel: "Role Guards · Registration State Machine",
        layer: "02 BACKEND",
        x: 290,
        y: 110,
        decisionTitle: "Strict 3-Role Middleware Isolation",
        decisionNote:
          "Separates Admin, Event Organizer, and Volunteer permissions at route and policy level so organizers only access their own event applicants.",
      },
      {
        id: "midtrans",
        label: "Midtrans Snap API",
        sublabel: "Snap Token · GoPay · QRIS · Bank Transfer",
        layer: "03 PAYMENT",
        x: 560,
        y: 35,
        decisionTitle: "Server-Minted Snap Tokens",
        decisionNote:
          "Transaction amounts and order IDs are signed server-side before returning a Snap Token, preventing client-side price tampering.",
      },
      {
        id: "webhook",
        label: "Webhook Settlement",
        sublabel: "Ngrok Tunnel · Signature Verification",
        layer: "03 CALLBACK",
        x: 560,
        y: 185,
        decisionTitle: "Webhook-Gated State Transitions",
        decisionNote:
          "Applicant status advances to paid strictly on verified Midtrans server-to-server callbacks, handling closed tabs and retries reliably.",
      },
      {
        id: "workflow",
        label: "Applicant Review & Storage",
        sublabel: "Payment-Gated CV/Portfolio (`storage:link`)",
        layer: "04 WORKFLOW",
        x: 830,
        y: 110,
        decisionTitle: "Gated CV & Portfolio Review",
        decisionNote:
          "Organizers review verified volunteer submissions and linked CV/portfolio documents only after automated payment settlement succeeds.",
      },
    ],
    edges: [
      { id: "v1", source: "client", target: "laravel", label: "Inertia", animated: true },
      { id: "v2", source: "laravel", target: "midtrans", label: "Mint Token", animated: true },
      { id: "v3", source: "midtrans", target: "webhook", label: "Settle" },
      { id: "v4", source: "webhook", target: "workflow", label: "Unlock", animated: true },
      { id: "v5", source: "laravel", target: "workflow", label: "RBAC Gate" },
    ],
  },
  "restaurant-pos-ha": {
    slug: "restaurant-pos-ha",
    title: "Restaurant POS — Active-Active Cloud HA Topology",
    subtitle: "Click any node to inspect the architecture decision note",
    nodes: [
      {
        id: "traffic",
        label: "POS Client Traffic",
        sublabel: "Cashier Terminals & stress-ng Load Suite",
        layer: "01 INGRESS",
        x: 20,
        y: 110,
        decisionTitle: "Empirical Stress Verification",
        decisionNote:
          "Used `stress-ng` to simulate peak dining-hour CPU/concurrency spikes and verify seamless load distribution across nodes.",
      },
      {
        id: "alb",
        label: "Azure Load Balancer",
        sublabel: "L4 Distribution & Health Probes",
        layer: "02 BALANCER",
        x: 290,
        y: 110,
        decisionTitle: "Zero Single-Node Bottleneck",
        decisionNote:
          "Azure Load Balancer continuously probes HTTP health on both VMs and reroutes traffic automatically if one node degrades.",
      },
      {
        id: "ws01",
        label: "Ubuntu VM (pos-ws01)",
        sublabel: "Nginx + PHP 8.3-FPM + Laravel POS",
        layer: "03 COMPUTE A",
        x: 560,
        y: 35,
        decisionTitle: "Stateless Compute Node A",
        decisionNote:
          "Configured identically to `pos-ws02` with Nginx and PHP 8.3-FPM, keeping zero local persistent state on VM disk.",
      },
      {
        id: "ws02",
        label: "Ubuntu VM (pos-ws02)",
        sublabel: "Nginx + PHP 8.3-FPM + Laravel POS",
        layer: "03 COMPUTE B",
        x: 560,
        y: 185,
        decisionTitle: "Active-Active Peer Node B",
        decisionNote:
          "Serves live traffic concurrently alongside `pos-ws01` rather than sitting idle as a cold standby.",
      },
      {
        id: "tidb",
        label: "TiDB Cloud",
        sublabel: "Managed Distributed MySQL Persistence",
        layer: "04 DATABASE",
        x: 830,
        y: 110,
        decisionTitle: "Consistent Shared Transactional Layer",
        decisionNote:
          "Centralizing relational persistence in TiDB Cloud eliminates split-brain writes between `pos-ws01` and `pos-ws02`.",
      },
    ],
    edges: [
      { id: "p1", source: "traffic", target: "alb", label: "HTTP", animated: true },
      { id: "p2", source: "alb", target: "ws01", label: "Active", animated: true },
      { id: "p3", source: "alb", target: "ws02", label: "Active", animated: true },
      { id: "p4", source: "ws01", target: "tidb", label: "SQL" },
      { id: "p5", source: "ws02", target: "tidb", label: "SQL" },
    ],
  },
  "ditjenpas-togaf": {
    slug: "ditjenpas-togaf",
    title: "Ditjenpas — TOGAF Chapter VII Regional Data Sync",
    subtitle: "Click any node to inspect the architecture decision note",
    nodes: [
      {
        id: "upt",
        label: "Regional UPT (3T Areas)",
        sublabel: "Local-First Capture · Intermittent WAN",
        layer: "01 EDGE / 3T",
        x: 20,
        y: 45,
        decisionTitle: "Local-First Resilience for 3T Connectivity",
        decisionNote:
          "UPT correctional units in frontier/outermost (3T) areas write operational records locally so daily workflows never halt when WAN links drop.",
      },
      {
        id: "kanwil",
        label: "Kanwil Regional Offices",
        sublabel: "Regional Aggregation & Validation",
        layer: "01 REGIONAL",
        x: 20,
        y: 175,
        decisionTitle: "Regional Validation Tier",
        decisionNote:
          "Kanwil offices aggregate unit-level reporting and validate schema compliance before forwarding deltas centrally.",
      },
      {
        id: "sync",
        label: "Data Sync Architecture",
        sublabel: "Store-and-Forward · Conflict Resolution",
        layer: "02 CH. VII SYNC",
        x: 360,
        y: 110,
        decisionTitle: "Asynchronous Eventual-Consistency Bridge",
        decisionNote:
          "Chapter VII defines deterministic queueing, retry policies, and conflict-resolution rules tailored for unstable regional bandwidth.",
      },
      {
        id: "pusdatin",
        label: "Central Pusdatin Servers",
        sublabel: "Authoritative National Repository (TOGAF)",
        layer: "03 CENTRAL",
        x: 700,
        y: 110,
        decisionTitle: "Cross-Chapter Traceable Central Core",
        decisionNote:
          "Serves as the national system of record with 1-to-1 ArchiMate entity traceability across Business, Application, Data, and Technology layers.",
      },
    ],
    edges: [
      { id: "d1", source: "upt", target: "sync", label: "Async Queue", animated: true },
      { id: "d2", source: "kanwil", target: "sync", label: "Batch Sync", animated: true },
      { id: "d3", source: "sync", target: "pusdatin", label: "Reconcile", animated: true },
    ],
  },
};
