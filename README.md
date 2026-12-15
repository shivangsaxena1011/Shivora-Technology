# SHIVORA Technologies

**We Build Digital Solutions That Move Your Business Forward.**

SHIVORA Technologies is a full-stack digital solutions agency focused on helping businesses, startups, entrepreneurs, coaching institutes, and growing organizations modernize operations through web platforms, AI workflow automation, custom software, dashboards, and system integrations.

---

## Business Services

1. **Website Development** — Business websites, landing pages, portfolio websites, e-commerce websites, educational websites, and custom web platforms.
2. **AI & Workflow Automation** — AI-powered business workflows, customer support automation, lead management automation, document & data processing automation, repetitive task automation, and AI integrations.
3. **Custom Software Development** — Business management systems, CRM systems, ERP-style applications, inventory management, employee management, booking & appointment systems, and custom web applications.
4. **Business Dashboards & Analytics** — Sales dashboards, business performance dashboards, data visualization, reporting systems, Excel/CSV data management platforms, and custom analytics solutions.
5. **API & System Integration** — Third-party API integration, payment gateway integration, communication integrations, database integrations, and existing software integrations.
6. **Technical Support & Digital Consulting** — Technical consultation, website maintenance, performance optimization, deployment assistance, and digital transformation guidance.

---

## Features

- **Real-Time 3D Agency Hero**: Dynamic Three.js / React Three Fiber interactive 3D core with adaptive DPR, mobile optimization, `prefers-reduced-motion` support, and graceful CSS fallback when WebGL is unavailable.
- **12 Dedicated Pages**: Home (`/`), Services (`/services`), Individual Service Details (`/services/[slug]`), Solutions (`/solutions`), Industries (`/industries`), About (`/about`), Our Process (`/process`), Contact (`/contact`), Start Your Project (`/start-your-project`), FAQ (`/faq`), Privacy Policy (`/privacy-policy`), and Terms & Conditions (`/terms`).
- **Full-Stack Project Inquiry System**:
  - Client & server-side validation (`src/lib/validation.ts`)
  - SQLite persistence via Node.js built-in `node:sqlite` (`src/lib/db.ts`)
  - Honeypot field, timing validation, and hashed-IP sliding-window rate limiting
  - Unique inquiry reference ID (`SHV-YYYYMMDD-XXXXXX`) returned on successful submission
  - Optional webhook forwarding (`INQUIRY_WEBHOOK_URL`) and admin read endpoint (`GET /api/inquiries` protected by `ADMIN_API_KEY`)
- **SEO & Accessibility**: Dynamic `sitemap.xml`, `robots.txt`, Open Graph metadata, JSON-LD structured data (`ProfessionalService`, `WebSite`, `FAQPage`), semantic landmarks, and keyboard navigation.

---

## Tech Stack

- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript
- **Styling & Typography**: Tailwind CSS v4 + self-hosted `Space Grotesk` and `DM Sans` (`@fontsource`)
- **3D & Motion**: Three.js, `@react-three/fiber`, `@react-three/drei`, Framer Motion, Lucide React
- **Backend & Persistence**: Next.js Route Handlers (`POST /api/inquiries`, `GET /api/inquiries`, `GET /api/health`) + Node.js built-in `node:sqlite`

---

## Architecture

```text
src/
├── app/
│   ├── api/
│   │   ├── health/route.ts          # SQLite database health check
│   │   └── inquiries/route.ts       # Inquiry validation, anti-spam, SQLite insert, admin GET
│   ├── services/[slug]/page.tsx     # Individual service specification pages
│   ├── solutions/page.tsx           # Filterable business solution blueprints
│   ├── industries/page.tsx          # Target business sectors & solutions
│   ├── start-your-project/page.tsx  # Dedicated project inquiry intake page
│   ├── contact/page.tsx             # Contact & inquiry submission page
│   ├── process/page.tsx             # 5-step delivery workflow
│   ├── about/page.tsx               # Company overview & engineering principles
│   ├── faq/page.tsx                 # FAQ page + FAQPage JSON-LD schema
│   ├── privacy-policy/page.tsx      # Privacy policy
│   ├── terms/page.tsx               # Terms & conditions
│   ├── sitemap.ts                   # Dynamic XML sitemap
│   ├── robots.ts                    # Search crawler directives
│   ├── layout.tsx                   # Root layout, fonts, Navbar, Footer, StructuredData
│   └── page.tsx                     # Agency homepage
├── components/                      # Modular UI, 3D scene, SEO, and inquiry form components
├── config/                          # Centralized services, solutions, industries, FAQs, site config
├── hooks/                           # Client capability detection (WebGL, mobile, reduced motion)
├── lib/                             # SQLite DB helper, shared validation, formatting utils
└── types/                           # Strict TypeScript interfaces
```

---

## Setup Instructions

### Prerequisites
- **Node.js 22.5+** (tested on Node.js 26.15.0, required for built-in `node:sqlite`)
- **npm 10+**

### Local Development

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
cp .env.example .env.local

# 3. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Environment Variables

See [`.env.example`](.env.example):

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical base URL used in Open Graph, `sitemap.xml`, and `robots.txt` |
| `DATABASE_PATH` | Optional | SQLite database file path (defaults to `./data/shivora.db`) |
| `ADMIN_API_KEY` | Recommended | Secret header key (`x-admin-key`) required to list inquiries via `GET /api/inquiries` |
| `INQUIRY_WEBHOOK_URL` | Optional | Server-side webhook URL notified on new project inquiries |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional | Public contact email displayed in Footer/Contact if set |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Optional | International WhatsApp number (digits only) for optional follow-up button |
| `NEXT_PUBLIC_LINKEDIN_URL` | Optional | LinkedIn profile/company URL |
| `NEXT_PUBLIC_INSTAGRAM_URL` | Optional | Instagram profile URL |
| `NEXT_PUBLIC_GITHUB_URL` | Optional | GitHub organization/profile URL |

---

## Verification & Deployment

### Node.js / Standard Server

```bash
# Type check
npx tsc --noEmit

# Lint
npm run lint

# Production build
npm run build

# Start production server
npm run start
```

### Cloudflare Workers & D1 Deployment

This project is configured for **Cloudflare Workers** via `@opennextjs/cloudflare` and **Cloudflare D1** (`wrangler.jsonc`, `open-next.config.ts`, `migrations/0001_create_project_inquiries.sql`).

`npm run build` executes `opennextjs-cloudflare build` directly (using `build:next` internally), so Cloudflare Workers Builds CI works out of the box with its default build command (`npm run build`) and deploy command (`npx wrangler deploy`):

```bash
# 1. Apply D1 schema migrations (remote)
npx wrangler d1 migrations apply shivora-technologies-db --remote

# 2. Set optional Worker secrets (recommended for admin retrieval)
npx wrangler secret put ADMIN_API_KEY
npx wrangler secret put INQUIRY_WEBHOOK_URL

# 3. Build Cloudflare Worker bundle (runs Next.js + OpenNext)
npm run build

# 4. Deploy to Cloudflare Workers
npm run deploy
# Note: On Windows if Application Control blocks local workerd.exe during OpenNext cache setup,
# run with OPEN_NEXT_DEPLOY=true:
# $env:OPEN_NEXT_DEPLOY="true"; npx wrangler deploy
```
