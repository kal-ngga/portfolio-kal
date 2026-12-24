# PROJECT CONTEXT: Kalingga Rafif — Interactive Technical Portfolio

## 1. Project Vision & Positioning
Build a production-grade, **Light-First Editorial Motion Portfolio with Subtle Industrial Craft** for **Kalingga Rafif Danisworo K** (Information Systems Undergraduate at Telkom University Jakarta, 2024–Present)[span_4](start_span)[span_4](end_span)[span_5](start_span)[span_5](end_span).

The portfolio serves recruiters, hiring managers, and tech leads across **three career tracks**:
1. **Software Engineering & Cloud** (`swe`)
2. **Data Analytics, BI & AI Engineering** (`data`)
3. **Systems Analysis & Enterprise Architecture** (`ea`)

---

## 2. Visual Direction & Design System — LOCKED (80% Editorial Motion + 20% Subtle Industrial)

> **STATUS: DESIGN SYSTEM LOCKED.** Do not revert to full-page spreadsheet grids, `+` corner crosshairs, `01 //` section prefixes, `[ BRACKET ]` labels, internal codes (`M-05`, `DB-LAB`, `SCOPE //`), heavy drop shadows, or walls of gray pill badges.

### Synthesized Visual Benchmarks
1. **Iyad Irviansyah** (`iyadirviansyah.framer.website`):
   - Focused narrow centered column (`max-w-[820px] mx-auto px-6`), generous outer whitespace.
   - Flat visual showcase cards where resting state shows clean artwork, **hover** fades in a signature brand color overlay (title + slash metadata), and **click** expands the card seamlessly into a full-bleed case study hero (`← Back` top-left, `Read from here! ↓` bottom strip).
   - Visual storytelling inside case studies: colored impact quote callout, proportional visual metric strip, annotated numbered anatomy (`01–04`), and alternating 2-column split blocks.
2. **Wahyu Ikbal** (`wahyuikbal.com`):
   - Two-tier project rhythm: visual featured showcase on top, followed by a compact, scannable icon-led list for supporting projects.
3. **Y27** (`y27site.framer.ai`) — adapted to Light Mode:
   - Clean 2-column Experience rows (`130px` date on left + `Role at [20px inline logo] Institution` & concise description on right). Zero boxed tables, zero repetitive metadata.

### Subtle Industrial Craft (The 20% Signature Layer)
- **Crisp Geometry:** Use `rounded-xl` (12px) on visual cards and feature containers with subtle `1px solid #E5E7EB` hairline borders.
- **Micro Dot-Grid Texture (`.bg-dot-matrix`):** Very faint dot pattern (`rgba(255,255,255,0.08)` over dark/colored brand overlays and `rgba(15,23,42,0.06)` over light `#F5F6F8` diagram/feature blocks).
- **Technical Anatomy Lines:** Thin hairline callout lines and monospace numbers (`01`–`04`) inside case studies to explain system architecture components.

### Strict Anti-AI Slop Rules
- **NO heavy drop shadows** (`shadow-md`, `shadow-lg`, `shadow-xl`), NO glassmorphism, NO purple/cyan neon AI gradients.
- **NO spreadsheet tables, NO `+` page-corner crosshairs, NO `01 //` section slashes, NO `[ BRACKET ]` labels, NO internal codes like `M-05` / `DB-LAB` / `SCOPE //`, and NO walls of gray pill boxes.**
- **NO fluff copywriting** (*"passionate developer"*, *"turning ideas into reality"*). Keep copy crisp, technical, and metric-driven.

### Typography Rules
- **Primary Font (`Inter`):** 90%+ of all text (Name, Role, Headings, Navigation, Card Hover Titles, Experience, Case Study Narrative, Buttons).
- **Technical Accent Font (`JetBrains Mono`):** Strictly limited to impact metrics (`90.79%`, `119,390`), dates/years (`2025 – 2026`), slash-separated metadata (`Dec 2026 / DWBI / 119k Records`), anatomy numbers (`01`–`04`), and `⌘K` shortcut hint.

### Color System (Light-First + Per-Project Signature Colors)
- `--bg-canvas`: `#FFFFFF`
- `--bg-surface`: `#F5F6F8` (Subtle flat container for feature splits, diagrams, and resting artwork backing)
- `--text-primary`: `#111827`
- `--text-secondary`: `#4B5563`
- `--text-muted`: `#6B7280`
- `--border-hairline`: `#E5E7EB`
- `--accent-primary`: `#0055FF` (Global Cobalt Blue for active tab underline, primary CV CTA, and links)

#### Per-Project `themeColor` (Used for Hover Overlays, Expanding Transitions & Full-Bleed Case Study Heroes)
| Slug | Project | `themeColor` |
| :--- | :--- | :--- |
| `voluntree` | Voluntree — Event Volunteer Platform | `#0055FF` (Cobalt Blue) |
| `hotel-dwbi` | Hotel Booking Demand DWBI | `#0B4F9C` (Steel Blue) |
| `waste-classifier` | Waste Classifier (Deep Learning) | `#0F5C6E` (Deep Slate Teal) |
| `rantainaik` | RantaiNaik Web Platform | `#1D4ED8` (Royal Indigo) |
| `restaurant-pos-ha` | High-Availability Restaurant POS | `#18212F` (Industrial Graphite) |
| `telkom-soe-edm` | PT Telkom Indonesia — SOE EDM | `#0A2540` (Corporate Navy) |
| `ditjenpas-togaf` | Ditjenpas — Enterprise Architecture | `#0044CC` (Blueprint Blue) |
| `careerfit-ai` | CareerFit AI — CV/JD Matcher | `#2B4C7E` (Slate Blue) |
| `project-in` | Project.in — Portfolio Gallery | `#1F2937` (Technical Charcoal) |

### Motion & Transition System (`motion/react`)
- **Curve:** Mechanical-smooth `[0.22, 1, 0.36, 1]`. Respect `prefers-reduced-motion`.
- **Tab Indicator:** Shared `layoutId` underline bar (`2px` `#0055FF`) on the Recruiter Lens switcher.
- **Signature Card-to-Full-Bleed Hero Expand:** Clicking a featured card triggers `TransitionContext` + `ProjectTransitionCurtain` (`fixed z-50`), animating from the clicked card's exact `getBoundingClientRect()` (rounded `12px`) to `100vw × 100vh` (`rounded: 0`) in ~`0.55s`, routing to `/work/[slug]` mid-transition (~`0.32s`) with zero white flash.

---

## 3. Tech Stack (Production Best Practices)
- **Framework:** Next.js (App Router) + React 19 + TypeScript (Strict mode)
- **Styling:** Tailwind CSS v4 (CSS-first tokens & `.bg-dot-matrix` utility in `globals.css`)
- **Motion & Transitions:** `motion` (`motion/react`)
- **Interactive Architecture Diagrams:** React Flow (`@xyflow/react`)
- **Command Palette:** `cmdk`
- **Icons:** `lucide-react` (thin stroke `1.5px`)
- **Dynamic OG Images:** `next/og` (`ImageResponse`)
- **Deployment Target:** Vercel (`@vercel/analytics`)

---

## 4. Page Architecture & Key Features

### A. Homepage (`/`) — Focused Column (`max-w-[820px] mx-auto px-6`)
1. **Top Meta Strip:** Left `Jakarta, Indonesia` · Right `Updated Dec 2026` + subtle `⌘K` button.
2. **Compact Identity Hero:** Name (`Kalingga Rafif`), dynamic role subtitle (follows `?role=`), concise 1–2 line focus statement, and solid `#0055FF` **Download CV** button with dropdown for 3 tailored PDFs.
3. **Underline Navigation & Recruiter Lens Bar:** Single hairline `border-b border-gray-200`. Left: `All`, `Software`, `Data & AI`, `Systems & EA` underline tabs synced with `?role=all|swe|data|ea`. Right: minimalist `GitHub`, `LinkedIn`, `Email` icons.
4. **Featured Visual Showcase (Iyad Style + Click Expand):**
   - 3–4 flagship projects based on active `?role=` track rendered as full-width flat visual cards (`rounded-xl border border-gray-200 aspect-[16/9] md:aspect-[16/8.5]`).
   - **Resting State:** Custom bespoke SVG/UI cover artwork (`ProjectVisualCover`) or real screenshot from `public/projects/[slug].png` with zero clutter.
   - **Hover State (Desktop):** Solid `project.themeColor` + faint `.bg-dot-matrix` fades in, displaying small wordmark, bold white `Inter` title, and `JetBrains Mono` slash metadata (`Dec 2026 / DWBI / 119,390 Records`).
   - **Mobile/Touch:** Title and metadata sit cleanly directly beneath the visual frame.
5. **Supporting Projects List (Wahyu Ikbal Style):** Remaining projects in a clean 1-column list (`[20px icon]` + **Title** + right-aligned metric + 1-line description).
6. **Experience, Education & Credentials (Y27 Light Mode + Inline Logo):**
   - Clean 2-column rows (`date` on left, `Role at [20px Logo] Institution` + 2-line description on right).
   - Consolidate the 4 Telkom University Jakarta teaching assistant roles into 2 crisp entries to minimize vertical repetition.
7. **Minimal Stack Row:** 2-column clean text list (`Software & Cloud`, `Data & AI`, `Systems & Governance`) separated by `·` dots (zero gray pill walls).
8. **Minimal Footer:** Click-to-copy email (`kalingga.rdk246@gmail.com`) on left[span_6](start_span)[span_6](end_span), `© 2026` on right.

### B. Case Study Page (`/work/[slug]`) — Editorial Storytelling + Subtle Industrial
1. **Full-Bleed Brand Hero (`h-[76vh]`–`82vh`):** Solid `project.themeColor` + `.bg-dot-matrix` + subtle wireframe watermark, top-left `← Back` button, title, concise summary, monospace slash metadata, and bottom `Read from here! ↓` smooth-scroll trigger strip.
2. **Impact Quote / Engineering Decision Callout:** 1 flat colored block matching `project.themeColor` highlighting the core engineering trade-off or result.
3. **Visual Metric Strip:** Proportional block/bar visualizers for real project numbers (e.g., `53% fewer errors` & `20% → 75% trash recall` for Waste Classifier[span_7](start_span)[span_7](end_span)[span_8](start_span)[span_8](end_span); `119,390 records + 4 APIs` for Hotel DWBI[span_9](start_span)[span_9](end_span)[span_10](start_span)[span_10](end_span); `80% full-stack delivery` for RantaiNaik[span_11](start_span)[span_11](end_span)).
4. **Annotated System Blueprint:** Concise problem context followed by interactive `ArchitectureFlow` (`@xyflow/react`) framed in `#F5F6F8 border border-gray-200 rounded-xl` + numbered `01–04` technical anatomy legend underneath.
5. **Alternating Split Feature Blocks:** Flat `#F5F6F8 border border-gray-200 rounded-xl` 2-column blocks (text on one side, visual/interactive `WasteClassifierInspector` Grad-CAM toggle or metric breakdown on the other).

### C. Global Utilities
- **Command Palette (`⌘K` / `Ctrl+K` via `cmdk`):** Quick project jump, switch `?role=`, filter by stack, copy email, download specific CV PDF.
- **Dynamic Open Graph (`/api/og`):** Clean Light-First Blue preview cards per role or project slug.

---

## 5. Candidate Profile & Content Inventory (Verified Data)

### Identity & Contact
- **Full Name:** Kalingga Rafif Danisworo K[span_12](start_span)[span_12](end_span)
- **Location:** Jakarta, Indonesia[span_13](start_span)[span_13](end_span)
- **Education:** Bachelor's Degree in Information Systems, Telkom University Jakarta (2024 – Present)[span_14](start_span)[span_14](end_span)[span_15](start_span)[span_15](end_span)
- **Email:** `kalingga.rdk246@gmail.com`[span_16](start_span)[span_16](end_span)
- **Phone:** `+62 811 1602 406`[span_17](start_span)[span_17](end_span)
- **GitHub:** `https://github.com/kal-ngga`[span_18](start_span)[span_18](end_span)
- **LinkedIn:** `https://www.linkedin.com/in/kalinggarafif/`[span_19](start_span)[span_19](end_span)

### Consolidated Experience & Credentials (For Y27-Style Layout)
1. `2025 – 2026` | **Teaching Assistant — Systems Analysis (APSI) & Web Dev (PAW)** at **[Telkom University]** Telkom University Jakarta[span_20](start_span)[span_20](end_span)
   - Guided undergraduate cohorts in requirements engineering, UML/process modeling, full-stack MVC architecture, and frontend-backend integration.
2. `Oct – Dec 2025` | **Lab Assistant — Database Systems & Algorithm Programming** at **[Telkom University]** Telkom University Jakarta[span_21](start_span)[span_21](end_span)[span_22](start_span)[span_22](end_span)
   - Assisted practical lab sessions and reviewed SQL queries, schema normalization, coding logic, and structured problem-solving[span_23](start_span)[span_23](end_span)[span_24](start_span)[span_24](end_span).
3. `2024 – Present` | **B.Sc. in Information Systems** at **[Telkom University]** Telkom University Jakarta[span_25](start_span)[span_25](end_span)[span_26](start_span)[span_26](end_span)
   - Focus across software engineering, relational databases & data warehousing, machine learning, and enterprise architecture governance.
4. `Jun 2026` | **Machine Learning with Python** at **[IBM]** IBM x Coursera[span_27](start_span)[span_27](end_span)[span_28](start_span)[span_28](end_span)
   - Covered supervised & unsupervised learning, regression, classification, K-Means clustering, validation, and model evaluation[span_29](start_span)[span_29](end_span).

### Complete 9-Project Inventory

#### Track: Software Engineering & Cloud (`swe`)
1. **Voluntree — Event Volunteer Web Platform** (`slug: voluntree`, May 2026, `#0055FF`)[span_30](start_span)[span_30](end_span)
   - **Role:** Full-Stack Engineer[span_31](start_span)[span_31](end_span) | **Metric:** Real-time Midtrans webhook + 3-role RBAC[span_32](start_span)[span_32](end_span)
   - **Stack:** Laravel 12, React 18, Inertia.js, Tailwind CSS, Midtrans Snap API, Ngrok[span_33](start_span)[span_33](end_span)
   - **Highlights:** Multi-role dashboards (Admin, EO, Volunteer)[span_34](start_span)[span_34](end_span); Snap Token payments (GoPay, QRIS, bank transfer) with automated webhook verification[span_35](start_span)[span_35](end_span); payment-gated applicant tracking workflow and `storage:link` file handling[span_36](start_span)[span_36](end_span).

2. **RantaiNaik — Full-Stack Web Platform** (`slug: rantainaik`, 2026, `#1D4ED8`)[span_37](start_span)[span_37](end_span)
   - **Role:** Project Manager & Main Developer[span_38](start_span)[span_38](end_span) | **Repo:** `https://github.com/PPL-kelA/rantainaik-tubes`[span_39](start_span)[span_39](end_span)
   - **Metric:** ~80% full-stack delivery + AI token limit management[span_40](start_span)[span_40](end_span)
   - **Highlights:** Coordinated team delivery, implemented ~80% of full-stack codebase, designed core business logic and AI token limit management, and maintained code quality standards[span_41](start_span)[span_41](end_span).

3. **High-Availability Restaurant POS Infrastructure** (`slug: restaurant-pos-ha`, Dec 2026, `#18212F`)
   - **Role:** Cloud & Deployment Engineer | **Metric:** 2-VM load-balanced setup verified with `stress-ng`
   - **Stack:** Laravel, Nginx, PHP 8.3-FPM, Ubuntu VMs (`pos-ws01`, `pos-ws02`), Azure Load Balancer, TiDB Cloud, `stress-ng`
   - **Highlights:** Deployed and load-tested a distributed Laravel POS architecture across dual Ubuntu VMs behind Azure Load Balancer connected to managed TiDB Cloud.

4. **Project.in — Portfolio Gallery Website** (`slug: project-in`, Jan 2026, `#1F2937`)[span_42](start_span)[span_42](end_span)
   - **Role:** Full-Stack Developer (Faculty Supervisor Collaboration)[span_43](start_span)[span_43](end_span) | **Metric:** Institutional CMS built with lecturer[span_44](start_span)[span_44](end_span)
   - **Stack:** Laravel, React, Inertia.js, Tailwind CSS, MySQL[span_45](start_span)[span_45](end_span)
   - **Highlights:** Responsive gallery interface, upload & categorization backend, SPA experience via Inertia.js[span_46](start_span)[span_46](end_span).

#### Track: Data, BI & AI Engineering (`data`)
5. **Hotel Booking Demand — Data Warehouse & BI** (`slug: hotel-dwbi`, Dec 2026, `#0B4F9C`)[span_47](start_span)[span_47](end_span)[span_48](start_span)[span_48](end_span)
   - **Role:** Data Engineer & BI Developer[span_49](start_span)[span_49](end_span)[span_50](start_span)[span_50](end_span) | **Metric:** 119,390 records + 4 external APIs[span_51](start_span)[span_51](end_span)[span_52](start_span)[span_52](end_span)
   - **Stack:** PostgreSQL (`stg`/`dw`), Pentaho PDI, Python, Scikit-learn, Streamlit, Looker Studio[span_53](start_span)[span_53](end_span)[span_54](start_span)[span_54](end_span)
   - **Highlights:** Star Schema data warehouse integrating Open-Meteo, Frankfurter, Nager.Date & country CSV[span_55](start_span)[span_55](end_span)[span_56](start_span)[span_56](end_span); Pentaho ETL with surrogate keys & reconciliation[span_57](start_span)[span_57](end_span); Balanced Scorecard KPIs, leak-free cancellation prediction, and 4-page Looker Studio dashboard[span_58](start_span)[span_58](end_span)[span_59](start_span)[span_59](end_span).

6. **Waste Classifier — Deep Learning Image Classification** (`slug: waste-classifier`, May–Jun 2026, `#0F5C6E`)[span_60](start_span)[span_60](end_span)[span_61](start_span)[span_61](end_span)
   - **Role:** Machine Learning Engineer[span_62](start_span)[span_62](end_span)[span_63](start_span)[span_63](end_span) | **Metric:** 62.53% → 90.79% accuracy (-53% errors)[span_64](start_span)[span_64](end_span)[span_65](start_span)[span_65](end_span)
   - **Stack:** PyTorch, ResNet18, Transfer Learning, Grad-CAM, Python[span_66](start_span)[span_66](end_span)[span_67](start_span)[span_67](end_span)
   - **Highlights:** 6-class classifier across 3 iterations[span_68](start_span)[span_68](end_span)[span_69](start_span)[span_69](end_span); discriminative LR fine-tuning on `layer3`/`layer4` (val 78.36% → 92.35%)[span_70](start_span)[span_70](end_span)[span_71](start_span)[span_71](end_span); class weighting lifted minority "trash" recall 20% → 75% (F1: 0.32 → 0.81)[span_72](start_span)[span_72](end_span)[span_73](start_span)[span_73](end_span); Grad-CAM analysis of glass vs. metal reflective confusion[span_74](start_span)[span_74](end_span).

7. **CareerFit AI — CV & Job Description Matching** (`slug: careerfit-ai`, May–Jun 2026, `#2B4C7E`)[span_75](start_span)[span_75](end_span)[span_76](start_span)[span_76](end_span)
   - **Role:** AI/ML Developer[span_77](start_span)[span_77](end_span)[span_78](start_span)[span_78](end_span) | **Metric:** Multi-factor ATS + semantic scoring[span_79](start_span)[span_79](end_span)[span_80](start_span)[span_80](end_span)
   - **Stack:** Python, NLP / Semantic Similarity, PDF Parsing, REST API Design[span_81](start_span)[span_81](end_span)[span_82](start_span)[span_82](end_span)
   - **Highlights:** Match scores, job-domain prediction, skill-gap analysis[span_83](start_span)[span_83](end_span)[span_84](start_span)[span_84](end_span); investigated PDF parsing edge cases across Canva/Figma templates and defined API architecture[span_85](start_span)[span_85](end_span)[span_86](start_span)[span_86](end_span).

#### Track: Systems Analysis & Enterprise Architecture (`ea`)
8. **Enterprise Data Management — PT Telkom Indonesia (Divisi SOE Service)** (`slug: telkom-soe-edm`, 2026, `#0A2540`)[span_87](start_span)[span_87](end_span)
   - **Role:** Data Architecture Lead (Domain M06)[span_88](start_span)[span_88](end_span) | **Metric:** Stanford Maturity + 4 compliance frameworks[span_89](start_span)[span_89](end_span)
   - **Stack:** Stanford DGMM, DAMA-DMBOK, COBIT, ITIL, ISO 27001, UU PDP, Oracle, PostgreSQL, NeutraDC[span_90](start_span)[span_90](end_span)
   - **Highlights:** Assessed Formalization & Master Data (NIPNAS) maturity via stakeholder interviews[span_91](start_span)[span_91](end_span); authored Chapters 1–4 covering Telkom 2030 strategy, hybrid infrastructure, and regulatory alignment[span_92](start_span)[span_92](end_span).

9. **Enterprise Architecture (TOGAF) — Ditjenpas** (`slug: ditjenpas-togaf`, 2026, `#0044CC`)[span_93](start_span)[span_93](end_span)
   - **Role:** Enterprise Architecture Modeler[span_94](start_span)[span_94](end_span) | **Metric:** End-to-end TOGAF architecture for 3T regions[span_95](start_span)[span_95](end_span)
   - **Stack:** TOGAF, ArchiMate, Visual Paradigm, Enterprise Data Sync[span_96](start_span)[span_96](end_span)
   - **Highlights:** Modeled Chapter VII (Data Architecture) synchronization between regional UPT/Kanwil offices in 3T areas and central Pusdatin servers with cross-chapter logical consistency[span_97](start_span)[span_97](end_span).

---

## 6. Target Directory Structure
```text
src/
├── app/
│   ├── layout.tsx                  # Inter + JetBrains Mono, TransitionProvider, CommandPalette
│   ├── page.tsx                    # Focused 820px Editorial Showcase (?role= aware)
│   ├── work/[slug]/page.tsx        # Full-bleed hero + storytelling ADR case study
│   ├── api/og/route.tsx            # Dynamic Open Graph cards
│   └── globals.css                 # Tailwind v4 tokens & .bg-dot-matrix utility
├── components/
│   ├── transitions/
│   │   ├── TransitionContext.tsx   # Tracks clicked card rect, color, slug & active state
│   │   └── ProjectTransitionCurtain.tsx # Expanding full-screen motion curtain
│   ├── home/
│   │   ├── IdentityHeader.tsx      # Meta strip, Name, dynamic subtitle, CV button, underline tabs
│   │   ├── FeaturedShowcase.tsx    # Flat visual cards with signature hover overlay & click expand
│   │   ├── ProjectVisualCover.tsx  # Bespoke SVG/UI covers (zero-404 resting artwork)
│   │   ├── SupportingList.tsx      # Wahyu Ikbal-style compact icon list
│   │   ├── ExperienceSection.tsx   # Y27-style 2-col rows with inline TU/IBM badges
│   │   ├── StackSummary.tsx        # Clean 2-col dot-separated skills row
│   │   └── MinimalFooter.tsx       # Click-to-copy email + © 2026 footer
│   ├── case-study/
│   │   ├── CaseStudyHero.tsx       # Full-bleed themeColor hero + ?role=-aware Back + "Read from here! ↓"
│   │   ├── VisualMetricStrip.tsx   # Proportional visual counters ("1 in 8" style)
│   │   ├── AnnotatedBlueprint.tsx  # React Flow frame + numbered 01–04 anatomy legend
│   │   └── SplitFeatureBlock.tsx   # Alternating #F5F6F8 2-col storytelling cards + Next Project expand
│   └── interactive/
│       ├── ArchitectureFlow.tsx    # @xyflow/react diagram viewer + clickable/keyboard Node ADR note
│       ├── WasteClassifierInspector.tsx # 3-iteration benchmark + 6-class breakdown + Grad-CAM toggle
│       └── CommandPalette.tsx      # cmdk modal (projects, roles, stack search, CV, LinkedIn/GitHub)
├── data/
│   ├── profile.ts                  # Identity, CV paths, consolidated experiences, stack
│   ├── projects.ts                 # 9 projects with themeColor, slashMeta & storytelling data
│   └── diagrams.ts                 # React Flow node & edge configs
└── public/
    ├── cv/                         # 3 tailored PDF resumes
    ├── logos/                      # Optional telkom-univ.png, ibm.png (fallback SVG monograms)
    └── projects/                   # Real 16:10 screenshots & Grad-CAM assets
```

---

## 7. Non-Negotiable Quality Gates
1. **Zero TypeScript errors (`tsc --noEmit`) & clean production build (`next build`).**
2. **Smooth 60fps card-to-full-bleed transition** with zero white flash and graceful `prefers-reduced-motion` support.
3. **Graceful Asset Fallbacks:** Every project card looks sharp immediately using bespoke `ProjectVisualCover` artwork until real screenshots are added to `public/projects/`.
4. **Mobile Readability:** On touch devices, card titles and metadata appear cleanly below the visual frame rather than hiding behind hover.
