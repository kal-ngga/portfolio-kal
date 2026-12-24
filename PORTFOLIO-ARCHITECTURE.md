# Dokumentasi Kondisi Website Portofolio — Kalingga Rafif

Dokumen ini merangkum kondisi aktual website portofolio **Kalingga Rafif Danisworo K** per **Desember 2026**, mencakup arah desain visual yang telah di-lock, arsitektur logika aplikasi, fitur interaktif, serta tech stack dan penyesuaian teknis yang diterapkan.

---

## 1. Status & Ringkasan Produksi

- **Status Build:** Lulus penuh (`npx tsc --noEmit`: 0 error, `npm run lint`: 0 error/warning, `npm run build`: 15/15 route sukses).
- **Route Map Aktual:**
  - `/` — Homepage Editorial Showcase (Partial Prerender, dinamis terhadap `?role=`).
  - `/work/[slug]` — 9 halaman studi kasus statis (`voluntree`, `hotel-dwbi`, `waste-classifier`, `ditjenpas-togaf`, `restaurant-pos-ha`, `rantainaik`, `telkom-soe-edm`, `careerfit-ai`, `project-in`).
  - `/api/og` — Generator kartu Open Graph dinamis (`1200×630`, `next/og`) berbasis `?slug=` atau `?role=`.
  - `/_not-found` — Halaman 404 kustom Light-First dengan pintasan kembali dan `⌘K`.

---

## 2. Design System & Arah Visual (LOCKED)

Arah desain menggunakan komposisi **80% Editorial Motion + 20% Subtle Industrial Craft** (terinspirasi dari ritme visual Iyad Irviansyah, keringkasan daftar Wahyu Ikbal, dan struktur pengalaman 2-kolom Y27 versi Light Mode).

### Prinsip Visual Utama
- **Light-First & Bersih:** Kanvas putih `#FFFFFF`, permukaan pendukung `#F5F6F8`, garis pemisah hairline `1px solid #E5E7EB`, tanpa heavy drop shadow (`shadow-md`/`shadow-lg`), tanpa glassmorphism berlebihan, dan tanpa gradasi neon.
- **Anti-Clutter:** Tidak menggunakan tabel spreadsheet, crosshair `+` di sudut halaman, prefix `01 //`, label `[ BRACKET ]`, kode internal (`M-05`, `SCOPE //`), maupun dinding pill badge abu-abu.
- **Geometri & Tekstur Subtle Industrial:**
  - Sudut tajam-rapi `rounded-xl` (`12px`) untuk kartu visual, blok fitur, dan bingkai diagram.
  - Utility tekstur halus di `src/app/globals.css`:
    - `.bg-dot-matrix`: titik `rgba(15, 23, 42, 0.06)` (16px grid) di atas wadah abu `#F5F6F8`.
    - `.bg-dot-matrix-dark`: titik `rgba(255, 255, 255, 0.08)` (16px grid) di atas overlay berwarna.

### Tipografi
- **Inter (`next/font/google`):** Digunakan untuk >90% teks (nama, subjudul, H1/H2, navigasi, narasi studi kasus, pengalaman, dan tombol) dengan tracking ketat `-0.03em` pada display heading.
- **JetBrains Mono (`next/font/google`):** Dibatasi ketat untuk angka/metrik (`tabular-nums` seperti `90.79%`, `119,390`), tahun/periode (`2025 – 2026`), slash metadata (`Dec 2026 / Data Warehouse & BI / 119,390 Records`), penomoran anatomi (`01–04`), dan tombol `⌘K`.

### Color Tokens & Per-Project Signature Color
- **Global Tokens:** `--bg-canvas: #FFFFFF`, `--bg-surface: #F5F6F8`, `--text-primary: #111827`, `--text-secondary: #4B5563`, `--text-muted: #6B7280`, `--border-hairline: #E5E7EB`, `--accent-primary: #0055FF`.
- **Signature `themeColor` per Proyek** (dipakai pada hover overlay, tirai transisi expand, full-bleed hero, impact quote, dan visual metric strip):
  - `voluntree`: `#0055FF` (Cobalt Blue)
  - `hotel-dwbi`: `#0B4F9C` (Steel Blue)
  - `waste-classifier`: `#0F5C6E` (Deep Slate Teal)
  - `rantainaik`: `#1D4ED8` (Royal Indigo)
  - `restaurant-pos-ha`: `#18212F` (Industrial Graphite)
  - `telkom-soe-edm`: `#0A2540` (Corporate Navy)
  - `ditjenpas-togaf`: `#0044CC` (Blueprint Blue)
  - `careerfit-ai`: `#2B4C7E` (Slate Blue)
  - `project-in`: `#1F2937` (Technical Charcoal)

### Aksesibilitas & Responsivitas
- Kontras warna memenuhi standar WCAG AA/AAA, dilengkapi `:focus-visible` ring biru `2px` dan dukungan `@media (prefers-reduced-motion: reduce)`.
- Pada mobile/touch: judul dan metadata kartu visual muncul rapi di bawah frame (tidak tersembunyi di balik hover), tab Recruiter Lens mendukung `overflow-x-auto`, dan blok metrik 10-segmen tetap proporsional.

---

## 3. Arsitektur Logic & Fitur Interaktif

### A. Recruiter Lens & Smart URL Routing (`?role=all|swe|data|ea`)
- Diatur melalui `src/lib/roles.ts` (`parseRole`, `getRoleMeta`, `ROLE_OPTIONS`, `CV_DOCUMENTS`).
- Underline tab (`All`, `Software`, `Data & AI`, `Systems & EA`) di `IdentityHeader.tsx` menggunakan `motion` `layoutId="role-underline"` dan menyinkronkan query `?role=` tanpa scroll jump.
- Perubahan `?role=` secara otomatis mengadaptasi:
  1. Subjudul dan pernyataan fokus pada Hero.
  2. Pemilahan **Featured Showcase** (4 proyek flagship untuk `all`, atau seluruh proyek pada track aktif) vs **More Work** (`SupportingList`).
  3. Pengurutan prioritas kategori di `StackSummary`.
  4. Target file PDF pada tombol solid biru **Download CV** (plus dropdown akses ke seluruh 3 versi PDF).
  5. Tombol `← Back` di halaman `/work/[slug]` membaca `?role=` agar mengembalikan pengunjung ke lens yang sama.

### B. Card-to-Full-Bleed Hero Expand Transition
- Diimplementasikan di `src/components/transitions/TransitionContext.tsx` dan `ProjectTransitionCurtain.tsx`.
- **Alur eksekusi:**
  1. Saat kartu proyek diklik, koordinat presisi diambil via `event.currentTarget.getBoundingClientRect()`.
  2. Overlay `fixed z-50` berwarna `project.themeColor` (+ `.bg-dot-matrix-dark`, wordmark, judul, slash metadata) dimulai tepat di posisi kartu (`borderRadius: 12px`) lalu mengembang ke `100vw × 100vh` (`borderRadius: 0px`) dalam `0.54s` dengan kurva `[0.22, 1, 0.36, 1]`.
  3. Pada `~310ms` (tengah animasi), `router.push('/work/' + slug)` dijalankan sehingga hero full-bleed halaman tujuan sudah ter-mount sebelum tirai memudar (`opacity: 0`), menghasilkan transisi mulus tanpa kedipan putih.
  4. Tombol `← Back` memicu transisi keluar halus; jika `prefers-reduced-motion` aktif, sistem langsung melakukan navigasi instan.

### C. Case Study Storytelling Engine (`/work/[slug]`)
Setiap studi kasus disusun dengan ritme narasi yang konsisten:
1. **`CaseStudyHero`:** Full-bleed hero (`min-h-[74vh]`–`80vh`) + watermark wireframe samar + tombol `← Back` + strip putih `Read from here! ↓` (smooth scroll).
2. **Impact Quote Callout:** Blok solid berwarna `project.themeColor` menyorot keputusan rekayasa utama.
3. **`VisualMetricStrip`:** Visualisasi data nyata bergaya proporsional (10-blok `53% fewer errors` + bar `Trash Recall 20% → 75%` untuk `Waste Classifier`, 8/10 blok `~80%` untuk `RantaiNaik`, serta 3-kolom counter untuk `Hotel DWBI`, `Voluntree`, `Ditjenpas`, dll.).
4. **`AnnotatedBlueprint` & `ArchitectureFlow` (`@xyflow/react`):**
   - Aktif pada 4 proyek arsitektur utama (`hotel-dwbi`, `voluntree`, `restaurant-pos-ha`, `ditjenpas-togaf`), definisi node/edge berada di `src/data/diagrams.ts`.
   - Mendukung klik langsung pada node canvas **dan** *Quick Node Stepper Strip* di bawah canvas untuk aksesibilitas mobile/keyboard, menampilkan *Architecture Decision Note* untuk tiap komponen.
   - Dilengkapi legenda anatomi bernomor `01–04` di bawah diagram.
5. **`SplitFeatureBlock` & `WasteClassifierInspector`:**
   - Kartu 2-kolom bergantian `#F5F6F8` untuk *Engineering Decisions & Trade-offs*, hasil terukur, deliverables, serta tombol expand `Next Case Study`.
   - Khusus `waste-classifier`, menyematkan `WasteClassifierInspector` berisi benchmark 3 iterasi (`62.53%` -> `78.36% val` -> `90.79% test / 92.35% val`), rincian recall 6 kelas, serta toggle **Grad-CAM ON/OFF** + pemilih sampel (`Glass Sample` vs `Metal Sample`).

### D. Global Utilities
- **`CommandPalette` (`⌘K` / `Ctrl+K` via `cmdk`):** Lompat cepat ke 9 proyek (bisa dicari berdasarkan nama maupun tech stack seperti `PyTorch`, `Laravel`, `TOGAF`), pindah Recruiter Lens, copy email, unduh 3 CV PDF, serta buka GitHub/LinkedIn.
- **Dynamic Open Graph (`/api/og`):** Menghasilkan preview card dinamis untuk link sharing LinkedIn/WhatsApp/X per proyek maupun per role.

---

## 4. Tech Stack Aktual & Penyesuaian Teknis

### Dependensi Utama (`package.json`)
| Paket | Versi | Peran |
| :--- | :--- | :--- |
| `next` | `16.5.3` | Framework App Router, Turbopack, Partial Prerendering, `next/og` |
| `react` / `react-dom` | `19.3.1` | Runtime UI |
| `typescript` | `^5` | Strict mode (`"strict": true`) |
| `tailwindcss` | `4.3.3` | Styling CSS-first via `@theme inline` di `globals.css` |
| `motion` | `^15.0.3` | Animasi `layoutId`, transisi tirai full-bleed, entrance halus |
| `@xyflow/react` | `^13.1.0` | Diagram arsitektur sistem interaktif |
| `cmdk` | `^1.1.1` | Modal Command Palette `⌘K` |
| `lucide-react` | `^1.96.0` | Ikon UI garis tipis (`1.5px` stroke) |

### Penyesuaian Teknis Penting yang Sudah Diterapkan
1. **Kompatibilitas Next.js 16 Cache Components / Partial Prerendering:**
   - Akses `await searchParams` di `src/app/page.tsx` dan `useSearchParams()` di `CaseStudyHero.tsx` dibungkus dalam `<Suspense>` agar halaman dapat di-prerender tanpa blocking error saat `next build`.
2. **Penyesuaian `lucide-react` v1.96+:**
   - Versi terbaru `lucide-react` menghapus ikon brand (`Github`, `Linkedin`). Keduanya diganti dengan inline SVG bersih (`1.5px` stroke) di `IdentityHeader.tsx` agar bebas error kompilasi dan tetap seragam.
3. **Graceful Zero-404 Asset Fallbacks:**
   - Seluruh 9 kartu proyek menggunakan komponen SVG kustom `ProjectVisualCover.tsx` dan logo institusi (`TU` / `IBM`) inline di `ExperienceSection.tsx`, sehingga website langsung tampil tajam tanpa broken image walaupun folder `public/projects/` masih kosong.
4. **Pembersihan Legacy Code:**
   - Komponen kerangka grid industrial lama (`GridSection`, `StickyHeader`, `Footer`, dan `src/components/portfolio/*`) telah dibersihkan agar codebase ramping dan memiliki satu sumber kebenaran.

---

## 5. Struktur Direktori Aktual

```text
src/
├── app/
│   ├── api/og/route.tsx                # Dynamic OG ImageResponse (?slug= & ?role=)
│   ├── work/[slug]/page.tsx            # 9 Static ADR Storytelling Case Studies
│   ├── globals.css                     # Tailwind v4 tokens, .bg-dot-matrix, a11y rules
│   ├── layout.tsx                      # Inter + JetBrains Mono, TransitionProvider, CommandPalette
│   ├── not-found.tsx                   # Custom Light-First 404
│   └── page.tsx                        # Focused 820px Homepage (?role= aware)
├── components/
│   ├── case-study/
│   │   ├── AnnotatedBlueprint.tsx      # Problem + React Flow + 01–04 anatomy legend
│   │   ├── CaseStudyHero.tsx           # Full-bleed themeColor hero + role-aware Back + Read from here!
│   │   ├── SplitFeatureBlock.tsx       # Alternating decisions + ML Inspector + Next Case Study
│   │   └── VisualMetricStrip.tsx       # Proportional blocks & counters
│   ├── home/
│   │   ├── ExperienceSection.tsx       # 4 consolidated 2-col rows with inline TU/IBM badges
│   │   ├── FeaturedShowcase.tsx        # Flat visual cards + hover overlay + click expand
│   │   ├── IdentityHeader.tsx          # Meta strip, Hero, CV dropdown, layoutId underline tabs
│   │   ├── MinimalFooter.tsx           # Click-to-copy email + © 2026
│   │   ├── ProjectVisualCover.tsx      # Bespoke architectural SVG covers
│   │   ├── StackSummary.tsx            # 2-col dot-separated stack list
│   │   └── SupportingList.tsx          # Compact 1-col supporting project list
│   ├── interactive/
│   │   ├── ArchitectureFlow.tsx        # @xyflow/react canvas + node stepper + ADR note
│   │   ├── CommandPalette.tsx          # cmdk modal (⌘K)
│   │   └── WasteClassifierInspector.tsx# 3-iteration benchmark + 6-class recall + Grad-CAM toggle
│   └── transitions/
│       ├── ProjectTransitionCurtain.tsx# Full-screen expanding motion curtain
│       └── TransitionContext.tsx       # Rect/color/phase transition state manager
├── data/
│   ├── diagrams.ts                     # React Flow nodes & edges for 4 flagship architectures
│   ├── profile.ts                      # Identity, role hero copy, consolidated experience, stack
│   └── projects.ts                     # Complete 9-project registry with themeColor & ADR data
└── lib/
    └── roles.ts                        # RoleTrack types, parser, & 3 CV PDF mappings
```

---

## 6. Checklist Pra-Deploy (Vercel)

1. Masukkan 3 file PDF CV asli ke `public/cv/`:
   - `public/cv/Kalingga-CV-SWE.pdf`
   - `public/cv/Kalingga-CV-Data.pdf`
   - `public/cv/Kalingga-CV-System-Analyst-PM.pdf`
2. Set environment variable `NEXT_PUBLIC_SITE_URL=https://domain-anda.com` di dashboard Vercel agar metadata Open Graph (`/api/og`) ter-resolve ke domain produksi.
3. (Opsional) Tambahkan `@vercel/analytics` di `layout.tsx` jika ingin memantau trafik per `?role=` lens.
