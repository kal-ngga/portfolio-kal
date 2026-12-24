# Kalingga Rafif — Interactive Technical Portfolio

[![Next.js](https://img.shields.io/badge/Next.js-16.5-111827?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-0055FF?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Deployed on Vercel](https://img.shields.io/badge/Live-Vercel-111827?style=flat-square&logo=vercel&logoColor=white)](https://portfolio-kal-tau.vercel.app)

> **Live Site:** [portfolio-kal-tau.vercel.app](https://portfolio-kal-tau.vercel.app) · **Architecture Docs:** [PORTFOLIO-ARCHITECTURE.md](./PORTFOLIO-ARCHITECTURE.md)

A Light-First, **Editorial Motion + Subtle Industrial** technical portfolio for **Kalingga Rafif Danisworo K** (Information Systems Undergraduate at Telkom University Jakarta). Engineered to adapt dynamically across three career tracks—**Software Engineering & Cloud**, **Data Analytics, BI & AI**, and **Systems Analysis & Enterprise Architecture**—via smart URL routing.

<p align="center">
  <a href="https://portfolio-kal-tau.vercel.app">
    <img src="https://portfolio-kal-tau.vercel.app/api/og" alt="Kalingga Rafif Technical Portfolio Preview" width="100%" />
  </a>
</p>

### Role-Specific Entry Points (Recruiter Lens)
- **Full Portfolio:** [portfolio-kal-tau.vercel.app](https://portfolio-kal-tau.vercel.app)
- **Software Engineering & Cloud:** [portfolio-kal-tau.vercel.app/?role=swe](https://portfolio-kal-tau.vercel.app/?role=swe)
- **Data Analytics, BI & AI:** [portfolio-kal-tau.vercel.app/?role=data](https://portfolio-kal-tau.vercel.app/?role=data)
- **Systems Analysis & Enterprise Architecture:** [portfolio-kal-tau.vercel.app/?role=ea](https://portfolio-kal-tau.vercel.app/?role=ea)

---

## Key Capabilities

- **Recruiter Lens (`?role=all|swe|data|ea`):** Synchronizes URL parameters with dynamic hero positioning, featured vs. supporting project priority, stack ordering, and a context-aware **Download CV** button (serving 3 tailored PDF resumes).
- **Card-to-Full-Bleed Hero Expand (`motion/react`):** Measures clicked card bounds (`getBoundingClientRect`) and animates a signature brand-colored curtain seamlessly into each `/work/[slug]` full-bleed hero with zero white flash and full `prefers-reduced-motion` support.
- **Interactive System Architecture Diagrams (`@xyflow/react`):** Clickable node-level Architecture Decision Records (ADRs) embedded inside flagship case studies (`Hotel DWBI`, `Voluntree`, `Restaurant POS HA`, `Ditjenpas TOGAF`), paired with an accessible node stepper for keyboard and mobile users.
- **Interactive ML Model & Grad-CAM Inspector:** 3-iteration benchmark comparator (`62.53%` → `78.36% val` → `90.79% test / 92.35% val`), 6-class recall breakdown (`Trash` recall `20% → 75%`), and an interactive Grad-CAM saliency overlay toggle for the Waste Classifier case study.
- **Command Palette (`⌘K` / `Ctrl+K` via `cmdk`):** Instant jump to any project, search by tech stack (`PyTorch`, `Laravel`, `PostgreSQL`, `TOGAF`), switch `?role=` lenses, copy email, or download specific CV PDFs.
- **Dynamic Open Graph Cards (`/api/og`):** Generates `1200×630` preview cards dynamically per project slug (`/api/og?slug=hotel-dwbi`) and per role track (`/api/og?role=data`) using `next/og`.

---

## Shipped Systems (9 Case Studies)

| Project | Track | Key Impact | Case Study |
| :--- | :--- | :--- | :--- |
| **Voluntree** | Software | Real-time Midtrans webhook settlement + 3-role RBAC | [Read ADR ↗](https://portfolio-kal-tau.vercel.app/work/voluntree) |
| **Hotel Booking DWBI** | Data & AI | 119,390 records + 4 external APIs → PostgreSQL Star Schema | [Read ADR ↗](https://portfolio-kal-tau.vercel.app/work/hotel-dwbi) |
| **Waste Classifier** | Data & AI | 62.53% → 90.79% test accuracy (-53% errors); Trash recall 20% → 75% | [Read ADR ↗](https://portfolio-kal-tau.vercel.app/work/waste-classifier) |
| **Ditjenpas TOGAF EA** | Systems & EA | End-to-end TOGAF/ArchiMate Data Sync across 3T regions | [Read ADR ↗](https://portfolio-kal-tau.vercel.app/work/ditjenpas-togaf) |
| **Restaurant POS HA** | Software | Active-Active 2-VM Azure LB + TiDB Cloud verified via `stress-ng` | [Read ADR ↗](https://portfolio-kal-tau.vercel.app/work/restaurant-pos-ha) |
| **RantaiNaik** | Software | ~80% full-stack delivery + server-side AI token limit management | [Read ADR ↗](https://portfolio-kal-tau.vercel.app/work/rantainaik) |
| **Telkom SOE Service EDM** | Systems & EA | Stanford DGMM Maturity Assessment + 4 frameworks + UU PDP | [Read ADR ↗](https://portfolio-kal-tau.vercel.app/work/telkom-soe-edm) |
| **CareerFit AI** | Data & AI | Multi-factor NLP scoring (Skills + ATS Keywords + Semantic Similarity) | [Read ADR ↗](https://portfolio-kal-tau.vercel.app/work/careerfit-ai) |
| **Project.in** | Software | Institutional portfolio CMS co-built with university faculty | [Read ADR ↗](https://portfolio-kal-tau.vercel.app/work/project-in) |

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework & Runtime** | Next.js 16 (App Router, Turbopack, Partial Prerendering), React 19, TypeScript (Strict) |
| **Styling & Typography** | Tailwind CSS v4 (CSS-first tokens), `Inter` + `JetBrains Mono` (`next/font/google`) |
| **Motion & Interactions** | `motion` (`motion/react`), `@xyflow/react`, `cmdk`, `lucide-react` |
| **Metadata & Deployment** | `next/og` (`ImageResponse`), Vercel |

For full design tokens, transition lifecycle details, and directory layout, see [PORTFOLIO-ARCHITECTURE.md](./PORTFOLIO-ARCHITECTURE.md).

---

## Local Development

### Prerequisites
- Node.js `20+` (tested on Node `24.x`)
- `npm` `10+`

### Setup & Run
```bash
git clone https://github.com/kal-ngga/portfolio-kal.git
cd portfolio-kal
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables
Create `.env.local` (and configure on Vercel) so Open Graph URLs resolve cleanly to your production domain:

```env
NEXT_PUBLIC_SITE_URL=https://portfolio-kal-tau.vercel.app
```

### Resume PDFs
Place the 3 tailored resume PDFs inside `public/cv/`:
- `public/cv/Kalingga-CV-SWE.pdf`
- `public/cv/Kalingga-CV-Data.pdf`
- `public/cv/Kalingga-CV-System-Analyst-PM.pdf`

### Verification & Build Audit
```bash
npx tsc --noEmit   # Strict TypeScript check
npm run lint       # ESLint check
npm run build      # Production build (Partial Prerender + 9 static case studies + /api/og)
```

---

## Contact

- **Email:** [kalingga.rdk246@gmail.com](mailto:kalingga.rdk246@gmail.com)
- **LinkedIn:** [linkedin.com/in/kalinggarafif](https://www.linkedin.com/in/kalinggarafif/)
- **GitHub:** [github.com/kal-ngga](https://github.com/kal-ngga)
