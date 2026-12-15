# SHIVORA Technologies

**We Build Digital Solutions That Move Your Business Forward.**

**Live Production Site:** [https://shivora.yuvaforge.workers.dev/](https://shivora.yuvaforge.workers.dev/)

SHIVORA Technologies is a B2B digital solutions and software engineering agency helping businesses, startups, entrepreneurs, coaching institutes, and growing organizations modernize operations through high-clarity web platforms, AI workflow automation, custom internal software, analytics dashboards, and system integrations.

---

## Business Services

1. **Website Development** — Business websites, landing pages, portfolio websites, e-commerce websites, educational websites, and custom web platforms.
2. **AI & Workflow Automation** — AI-powered business workflows, customer support automation, lead management automation, document & data processing automation, repetitive task automation, and AI integrations.
3. **Custom Software Development** — Business management systems, CRM systems, ERP-style applications, inventory management, employee management, booking & appointment systems, and custom web applications.
4. **Business Dashboards & Analytics** — Sales dashboards, business performance dashboards, data visualization, reporting systems, Excel/CSV data management platforms, and custom analytics solutions.
5. **API & System Integration** — Third-party API integration, payment gateway integration, communication integrations, database integrations, and existing software integrations.
6. **Technical Support & Digital Consulting** — Technical consultation, website maintenance, performance optimization, deployment assistance, and digital transformation guidance.

---

## Key Features

- **Real-Time 3D Business Systems & AI Workflow Engine**:
  - Built with Three.js, React Three Fiber, and `@react-three/drei` using three interactive architectural layers directly representing SHIVORA's services: **Web Interface & Analytics** (glass UI frame + animated 3D KPI bars), **AI Workflow Core** (procedural GLSL shader core + iridescent ring + 3 orbiting pipeline nodes), and **Custom Systems & APIs** (modular CRM/ERP/database blocks + vertical data conduits).
  - Clicking either a 3D layer or the synchronized dock (`WEB PLATFORMS` / `AI AUTOMATION` / `CUSTOM SYSTEMS`) updates the active 3D focus and live service context strip with a direct `/services/[slug]` link. Includes `IntersectionObserver` frame pausing, adaptive DPR, `touch-action: pan-y` on mobile, `prefers-reduced-motion` support, and a CSS architectural fallback when WebGL is unavailable.
- **12 Dedicated App Router Pages**:
  - Home (`/`), Services (`/services`), Individual Service Specifications (`/services/[slug]`), Solutions (`/solutions`), Industries (`/industries`), About (`/about`), Our Process (`/process`), Contact (`/contact`), Start Your Project (`/start-your-project`), FAQ (`/faq`), Privacy Policy (`/privacy-policy`), and Terms & Conditions (`/terms`).
- **Interactive UX & Accessibility**:
  - Keyboard-navigable `What We Can Build` tabs (`ArrowLeft`/`ArrowRight`/`Home`/`End` + WAI-ARIA linkage), filterable `/solutions` gallery with `?service=` deep-link prefill, FAQ accordion, and responsive mobile drawer (`Escape` & viewport auto-close).
  - Bottom-right **SHIVORA Assistant** (`CustomerAssistantWidget` + `POST /api/assistant`): hybrid grounded solution guide that answers questions from SHIVORA's real catalog (`services`, `process`, `industries`, `faq`), supports optional `GEMINI_API_KEY` synthesis, and deep-links into `/start-your-project?service=...&description=...` with Step 1 prefilled.
  - Mobile-optimized spacing and `16px` mobile form controls across all inputs, selects, and textareas to prevent iOS Safari focus zoom.
- **Full-Stack Project Inquiry Workflow & Persistence**:
  - Guided 2-step project inquiry form with starter prompt pills, optional budget/reference URL panel, and unified client + server validation (`src/lib/validation.ts`).
  - Dual database backend (`src/lib/db.ts`): persists directly to **Cloudflare D1** (`env.DB`) in production Workers and falls back automatically to built-in `node:sqlite` for local Node development.
  - Anti-spam protection: honeypot field check, minimum form dwell check, and SHA-256 hashed-IP sliding-window rate limiting (`5` submissions per `10` minutes).
  - Returns a unique reference ID (`SHV-YYYYMMDD-XXXXXX`) on `201 Created`, supports optional webhook notifications (`INQUIRY_WEBHOOK_URL`), and exposes an authenticated admin endpoint (`GET /api/inquiries` with timing-safe `x-admin-key` verification).
- **SEO & Discovery**:
  - Dynamic `sitemap.xml` and `robots.txt`, per-page metadata & Open Graph tags, and JSON-LD structured data (`ProfessionalService`, `WebSite`, `FAQPage`).

---

## Tech Stack

- **Framework**: Next.js `16.5.1` (App Router, Turbopack) + React `19.3.1` + TypeScript `5`
- **Styling & Typography**: Tailwind CSS `4.3.3` + self-hosted `Space Grotesk` and `DM Sans` (`@fontsource`)
- **3D & Icons**: `three`, `@react-three/fiber`, `@react-three/drei`, `lucide-react`
- **Edge Deployment & Database**: `@opennextjs/cloudflare`, Wrangler `4`, Cloudflare Workers + Cloudflare D1 (with local `node:sqlite` support)

---

## Architecture

```text
├── migrations/
│   └── 0001_create_project_inquiries.sql   # D1 / SQLite schema & indexes
├── open-next.config.ts                     # OpenNext Cloudflare adapter configuration
├── wrangler.jsonc                          # Worker name ('shivora') & D1 binding ('DB')
└── src/
    ├── app/
    │   ├── api/
    │   │   ├── health/route.ts             # GET health check (verifies D1 / SQLite connectivity)
    │   │   └── inquiries/route.ts          # POST inquiry persistence & admin GET endpoint
    │   ├── services/
    │   │   ├── page.tsx                    # All 6 services overview
    │   │   └── [slug]/page.tsx             # Static-generated service detail pages
    │   ├── solutions/page.tsx              # Filterable business solution blueprints
    │   ├── industries/page.tsx             # Target business sectors & solutions
    │   ├── start-your-project/page.tsx     # Dedicated project brief intake page
    │   ├── contact/page.tsx                # Contact details & guided project brief
    │   ├── process/page.tsx                # 5-step delivery workflow
    │   ├── about/page.tsx                  # Company overview & engineering principles
    │   ├── faq/page.tsx                    # Full FAQ + FAQPage JSON-LD schema
    │   ├── privacy-policy/page.tsx         # Data privacy & security disclosures
    │   ├── terms/page.tsx                  # Terms & conditions
    │   ├── sitemap.ts                      # Dynamic XML sitemap
    │   ├── robots.ts                       # Search crawler directives
    │   ├── layout.tsx                      # Root layout, fonts, Navbar, Footer, JSON-LD
    │   └── page.tsx                        # Agency homepage
    ├── components/
    │   ├── common/                         # Logo & FAQ accordion
    │   ├── contact/                        # Guided 2-step ProjectInquiryForm
    │   ├── footer/                         # Multi-column Footer
    │   ├── hero/                           # HeroSection
    │   ├── navigation/                     # Sticky Navbar + mobile drawer
    │   ├── seo/                            # Global StructuredData JSON-LD
    │   ├── solutions/                      # CapabilitiesTabs & SolutionsGalleryClient
    │   └── three/                          # Dynamic SparkCoreCanvas & SparkCoreScene
    ├── config/                             # Centralized services, solutions, industries, FAQs, site config
    ├── hooks/                              # useDeviceCapabilities (WebGL, mobile, reduced motion)
    ├── lib/                                # D1/SQLite DB layer, shared validation, link builders
    └── types/                              # Strict TypeScript interfaces
```

---

## Setup Instructions

### Prerequisites

- **Node.js 22.5+** (required for built-in `node:sqlite` in local Node development; Workers CI uses Node `24`)
- **npm 10+**

### Local Development

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
cp .env.example .env.local

# 3. Start Next.js development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Environment Variables

See [`.env.example`](.env.example). Never commit `.env` or `.env.local` files.

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical base URL for Open Graph, `sitemap.xml`, and `robots.txt` |
| `DATABASE_PATH` | Optional | Local SQLite file path when running outside Cloudflare Workers (defaults to `./data/shivora.db`) |
| `ADMIN_API_KEY` | Recommended | Secret header key (`x-admin-key`) protecting `GET /api/inquiries` (also used as IP-hash salt) |
| `INQUIRY_WEBHOOK_URL` | Optional | Server-side webhook URL notified on new project inquiries |
| `GEMINI_API_KEY` | Optional | Enables optional AI-synthesized replies in `POST /api/assistant` (falls back cleanly to deterministic grounded responses when unset) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional | Public contact email displayed in Footer, Contact page, and confirmation view |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Optional | International WhatsApp number (digits only) for optional follow-up links |
| `NEXT_PUBLIC_LINKEDIN_URL` | Optional | LinkedIn URL rendered in Footer when configured |
| `NEXT_PUBLIC_INSTAGRAM_URL` | Optional | Instagram URL rendered in Footer when configured |
| `NEXT_PUBLIC_GITHUB_URL` | Optional | GitHub URL rendered in Footer when configured |

---

## Verification & Deployment

### Verification Commands

```bash
# TypeScript typecheck
npx tsc --noEmit

# ESLint
npm run lint

# Standard Next.js production build (for Node.js hosting)
npm run build:next

# Cloudflare Workers OpenNext build (default CI build script)
npm run build
```

### Cloudflare Workers & D1 Deployment

Live deployment is hosted at **[https://shivora.yuvaforge.workers.dev/](https://shivora.yuvaforge.workers.dev/)** using `@opennextjs/cloudflare` and **Cloudflare D1** (`wrangler.jsonc`, `open-next.config.ts`, `migrations/0001_create_project_inquiries.sql`):

```bash
# 1. Apply D1 schema migrations (remote)
npx wrangler d1 migrations apply shivora-db --remote

# 2. Set optional Worker secrets
npx wrangler secret put ADMIN_API_KEY
npx wrangler secret put INQUIRY_WEBHOOK_URL

# 3. Build & deploy to Cloudflare Workers
npm run deploy
```

Cloudflare Workers Builds CI automatically builds and deploys commits pushed to `main` using `npm run build` (`opennextjs-cloudflare build`) followed by `npx wrangler deploy`.
