# Shlok Ramteke — Developer Portfolio & AI Systems Interface

[![Vite](https://img.shields.io/badge/Vite-7.3.0-646CFF?style=flat&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-19.2.3-61DAFB?style=flat&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Motion](https://img.shields.io/badge/Motion-Framer_Motion-F01F7A?style=flat&logo=framer&logoColor=white)](https://motion.dev/)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat&logo=vercel&logoColor=white)](https://www.theshlok.tech/)

A cyber-terminal inspired developer portfolio and AI systems interface engineered for high performance, smooth micro-interactions, privacy-first telemetry, and comprehensive project showcasing.

🌐 **Live Site**: [theshlok.tech](https://www.theshlok.tech)

---

## ⚡ Highlights & Key Features

- **Cyber-Terminal Aesthetic**: Dark-mode glassmorphic HUD design with cyan/neon accents, custom scanline cues, terminal badges, and interactive corner brackets.
- **Interactive Motion Engine**: Fluid layout reveals, hover state transforms, and scroll-progress telemetry powered by `motion/react`.
- **Featured Systems & Services Showcase**:
  - **CipherForm**: Zero-knowledge AES-256-GCM encrypted form builder with Google Gemini RAG and SSE streaming citations.
  - **ConvertZone**: 100% client-side media converter & timeline trimmer using FFmpeg WebAssembly.
  - **Budget Beam**: High-performance finance tracker built on Next.js, Drizzle ORM, and PostgreSQL.
  - **The Inkling**: Modern full-stack publication platform with Next.js and MongoDB.
  - **Game Manager**: Filterable video game library tracker.
- **Dual Telemetry & Privacy-First Analytics**:
  - **Custom Supabase Visitor Logging**: Secure serverless visitor analytics (`/api/help.ts`) with UUID visitor cookies, IP geolocation metadata, and referrer attribution.
  - **Google Analytics 4 & Microsoft Clarity**: Automatic section intersection tracking (`section_view`), click telemetry (`section_click`), and interaction monitoring.
  - **Vercel Analytics**: Built-in Core Web Vitals and speed telemetry.
- **SEO & Dynamic Social Graph Engine**:
  - Automated JSON-LD structured data and semantic Open Graph / Twitter Card tags.
  - Dedicated in-browser OG Image Generator (`/og-generator.html`).
- **Web3Forms Contact Gateway**: Direct async submission with client-side state handling and validation.

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend Framework** | [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Vite 7](https://vitejs.dev/) |
| **Styling & Design System** | [Tailwind CSS](https://tailwindcss.com/), Custom Design Tokens, CSS Grid / Flexbox |
| **Animations & Transitions**| [Motion](https://motion.dev/) (`motion/react`) |
| **UI Components & Primitives** | [Radix UI](https://www.radix-ui.com/), [Lucide React](https://lucide.dev/), [Sonner](https://sonner.emilkowal.ski/) |
| **Backend & Serverless API** | [Vercel Serverless Functions](https://vercel.com/docs/functions), [Supabase](https://supabase.com/) |
| **Form Processing** | [Web3Forms API](https://web3forms.com/) |
| **Analytics & Telemetry** | [Vercel Analytics](https://vercel.com/analytics), Google Analytics (GA4), Microsoft Clarity |
| **Package Management** | [Bun](https://bun.sh/) / [npm](https://www.npmjs.com/) |

---

## 📂 Project Structure

```text
develop-portfolio-new/
├── api/
│   └── help.ts                 # Serverless visitor tracking & Supabase logging API
├── public/
│   ├── cipherform.png          # CipherForm terminal dashboard preview
│   ├── convertzone.png         # ConvertZone WebAssembly suite preview
│   ├── budgetBeam.png          # Budget Beam dashboard preview
│   ├── inkling.png             # The Inkling publication preview
│   ├── game-library.png        # Game Manager preview
│   ├── og-image.png            # Open Graph social preview (1200x630)
│   ├── og-generator.html       # Visual OG image design canvas
│   └── favicon.ico             # Application icon
├── src/
│   ├── components/
│   │   ├── SystemHeader.tsx    # Terminal HUD hero section & status monitor
│   │   ├── Capabilities.tsx    # Core engineering domains & architectural skills
│   │   ├── ExecutionLog.tsx    # Work history, impact metrics, and timelines
│   │   ├── RunningServices.tsx # Featured projects grid with interactive cards
│   │   ├── AuxiliaryModules.tsx# Specialised competencies & toolchains
│   │   ├── Contact.tsx         # Web3Forms contact interface
│   │   ├── MetaTags.tsx        # Dynamic SEO, Twitter card, and Open Graph manager
│   │   ├── ScrollProgress.tsx  # Header viewport scroll-depth indicator
│   │   ├── SystemFooter.tsx    # Status footer and social links
│   │   ├── figma/              # Image fallback and asset wrappers
│   │   ├── terminal/           # Terminal UI building blocks
│   │   └── ui/                 # Accessible Radix-based UI primitives
│   ├── utils/
│   │   ├── env.ts              # Type-safe environment variable accessors
│   │   └── visitorTracking.ts  # Client-side telemetry and visitor attribution
│   ├── App.tsx                 # Root application component and GA section observer
│   ├── index.css               # Design tokens, typography, and utility layers
│   └── main.tsx                # Application bootstrap & Vercel Analytics provider
├── supabase/
│   └── migrations/
│       └── 20260809000000_create_visitor_logs.sql # Visitor log table schema & indexes
├── .env.example                # Sample environment configuration
├── package.json                # Project dependencies and script definitions
├── vite.config.ts              # Vite bundler, plugins, and alias configuration
└── README.md                   # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: `v18.0.0` or higher (Node 20+ recommended)
- **Package Manager**: [Bun](https://bun.sh/) (preferred) or `npm` / `pnpm`

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/ShlokRamteke/developer-portfolio.git
   cd developer-portfolio
   ```

2. **Install dependencies**:
   ```bash
   bun install
   # or
   npm install
   ```

3. **Configure Environment Variables**:
   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   Fill in your API keys and configuration values (see [Environment Variables](#-environment-variables)).

4. **Start the local development server**:
   ```bash
   bun run dev
   # or
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) (or the port shown in your terminal) to view the application.

---

## 🔑 Environment Variables

Create a `.env.local` file in the project root:

```ini
# --- Form & Contact ---
VITE_ACCESS_KEY_FORM=your_web3forms_access_key

# --- Profile & Social Links ---
VITE_WEBSITE_URL=https://www.theshlok.tech
VITE_EMAIL_ID=your_email@example.com
VITE_GITHUB_PROFILE_URL=https://github.com/ShlokRamteke
VITE_LINKEDIN_PROFILE_URL=https://linkedin.com/in/shlok-ramteke

# --- SEO & Verification ---
VITE_GOOGLE_SITE_VERIFICATION=your_google_search_console_token

# --- Analytics & Telemetry ---
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
VITE_CLARITY_ID=your_clarity_project_id

# --- Serverless Visitor Tracking (Supabase) ---
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

---

## 🗄️ Database & Visitor Tracking Setup

If using the visitor logging feature with Supabase:

1. Create a Supabase project at [supabase.com](https://supabase.com).
2. Run the migration script located at [`supabase/migrations/20260809000000_create_visitor_logs.sql`](file:///Users/shlok/Projects/Develop-portfolio-new/supabase/migrations/20260809000000_create_visitor_logs.sql) in your Supabase SQL Editor.
3. Configure `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in your environment settings (or Vercel project environment variables).

---

## 📦 Build & Production

To generate an optimized production bundle:

```bash
bun run build
# or
npm run build
```

To preview the production build locally:

```bash
bun run preview
# or
npm run preview
```

---

## 👤 Author

**Shlok Ramteke**
- Website: [theshlok.tech](https://www.theshlok.tech)
- GitHub: [@ShlokRamteke](https://github.com/ShlokRamteke)
- LinkedIn: [Shlok Ramteke](https://linkedin.com/in/shlok-ramteke)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).