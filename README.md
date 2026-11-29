# MealBridge — Food That Finds Its Way

> **SSN YRC – Mega Online Activity Event 2026 | Website Development**  
> A complete, responsive, and responsible community food-redistribution platform frontend concept.

---

## 1. Project Overview

**MealBridge** is a modern social-impact platform concept demonstrating how surplus edible food from sources such as college canteens, banquets, event caterers, bakeries, and retail grocers can be responsibly identified, safety-verified, tracked, and directed toward community food-support initiatives (youth shelters, community kitchens, elder homes, and food banks).

### Tagline
*Food That Finds Its Way.*

### Core Message
Food that remains wholesome and suitable for dignified consumption should never be needlessly discarded into landfills when it can support local community nutrition initiatives. Responsible redistribution requires transparent time logs, temperature monitoring, and allergen disclosure.

---

## 2. Brand Identity & Dual Theme System

MealBridge features a distinctive brand identity with two switchable visual themes accessible via an interactive theme switcher in the navigation bar:

### Theme A: Tomato & Butter (`tomato-butter` — Default)
- **Primary (`#B74332`)**: Rich Tomato Red — primary buttons, brand mark, active navigation, links, and key action accents.
- **Accent (`#F2B544`)**: Warm Golden Butter — highlights, secondary badges, illustration accents, and visual emphasis.
- **Background (`#FFF6DD`)**: Warm Butter Cream — main canvas and card backdrops.
- **Secondary (`#7C9A6D`)**: Basil / Sage Green — supporting verification badges and decorative elements.
- **Text (`#342F29`)**: Warm Charcoal Ink — readable headings and body typography.

### Theme B: Midnight Plum & Peach (`midnight-plum`)
- **Primary (`#4C315B`)**: Midnight Plum — refined primary brand presence, primary controls, and active links.
- **Accent (`#E9A58D`)**: Warm Peach — highlights, CTA details, and focal illustrations.
- **Background (`#FFF4EA`)**: Soft Peach Cream Canvas — gentle, editorial surfaces and content zones.
- **Secondary (`#C5A6D2`)**: Soft Lilac / Plum Tint — secondary tags and subtle visual accents.
- **Text (`#302A35`)**: Deep Plum Charcoal Ink — clear, high-contrast readable text.

### Theme Architecture
- Centered on CSS Custom Properties (`var(--color-primary)`, `var(--color-accent)`, `var(--color-secondary)`, `var(--color-background)`, `var(--color-text)`).
- Instant switching without page reload via `ThemeProvider` (`data-theme` attribute on root `<html>`).
- Saved in browser `localStorage` (`mealbridge_selected_theme_v1`) to persist across refreshes and sessions.
- Theme-aware charts in `Recharts` dynamically updating colors to match the active theme.

---

## 3. Redesigned Logo Mark

MealBridge features a custom SVG logo mark (`MealBridgeLogo.tsx` and `/mealbridge-icon.svg`):
- **Arch of Care**: An overarching dynamic redistribution bridge spanning between community partners.
- **Nourishment Bowl**: A community bowl resting upon the bridge deck symbolizing dignified sustenance.
- **Sprout & Steam**: Dual vitality leaves representing fresh harvest and food safety.
- Fully theme-aware: Adapts its fill and stroke colors instantly when toggling between **Tomato & Butter** and **Midnight Plum & Peach**.

---

## 4. Reality & Prototype Boundary (Disclaimer)

**MealBridge is an academic, frontend-only demonstration platform.**

All listings, organizations, tracking stages, portion numbers, and transactions are simulated and persisted in browser `localStorage`. 

The website does **NOT**:
- Arrange real food pickups or logistics.
- Connect real donors to real beneficiaries.
- Verify real charities or entities.
- Issue real food safety certifications.
- Collect real monetary donations.

---

## 5. Technology Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS with custom CSS variables theme engine
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Forms & Validation**: React Hook Form + Zod
- **Data Visualizations**: Recharts (with theme-responsive color adaptation)
- **State & Persistence**: React State + resilient browser `localStorage` utility
- **Testing**: Vitest + React Testing Library + JSDOM

---

## 6. Implemented Routes & Features

| Route | Page | Key Features |
|---|---|---|
| `/` | **Home** | Custom hero section, live impact metrics, 4-stage workflow explainer, featured listings, category browser, safety preview, and community partner spotlights. |
| `/food-board` | **Food Rescue Board** | 14+ realistic demonstration surplus batches across 5 categories, real-time multi-facet filtering (category, status, donor source), sorting, instant keyword search, and responsive cards. |
| `/food-board/:id` | **Food Listing Details** | Detailed batch logs, storage conditions, preparation timestamps, allergen disclosures, similar batch suggestions, and full CRUD operations (edit, delete, mark closed/reopen) for user-created listings. |
| `/share` | **Share Surplus** | Complete surplus intake form with Zod schema validation, image preview with fallback, calculated meal equivalents, and persistent local storage. |
| `/partners` | **Community Partners** | Directory of 8 fictional grassroots organizations (shelters, community kitchens, food banks), category filters, detailed modal profiles, and simulated contact request modal. |
| `/tracker` | **Bridge Tracker** | Multi-shipment interactive timeline tracing food from canteen logging through temperature assessment, thermal packaging, transit, and community dining. Includes interactive stage advance and reset controls. |
| `/food-safety` | **Food Safety Centre** | Knowledge hub grounded in FSSAI and WHO guidance, temperature Danger Zone breakdown (5°C to 60°C), sensory testing fallacy debunking, conservative "When NOT to Donate" criteria, and an interactive 6-point pre-donation checklist. |
| `/impact` | **Impact Dashboard** | Real-time charts via Recharts (category distribution bar chart, donor origin pie chart, monthly growth timeline) adapting to the selected theme palette, dynamic portion calculations, and methodology disclosures. |
| `/simulator` | **Food Rescue Simulator** | Branching scenario decision lab featuring 6 practical dilemmas (lukewarm buffet curry, unlabelled bakery allergens, swollen tetra-packs, uncooled trunk transit, oversized donations, open buffet self-service) with feedback and statutory citations. |
| `/about` | **About MealBridge** | Problem statement (UNEP Food Waste Index), connection to Youth Red Cross humanitarian principles, prototype disclaimer, and authoritative source bibliography. |
| `*` | **Not Found** | Friendly 404 page with navigation back to safety. |

---

## 7. Setup & Local Development

### Prerequisites
- Node.js (v18+ recommended)
- npm or pnpm

### Installation
```bash
# Clone or navigate to the directory
cd mealbridge

# Install dependencies
npm install

# Start development server
npm run dev
```

### Verification & Testing
```bash
# Run unit and component test suite
npm test

# Run TypeScript typecheck
npx tsc --noEmit

# Run ESLint
npm run lint

# Build production bundle
npm run build
```

---

## 8. GitHub Pages Deployment

MealBridge is fully configured for automated continuous deployment to **GitHub Pages** using GitHub Actions.

### Deployment URL Format
```
https://<YOUR-GITHUB-USERNAME>.github.io/MealBridge/
```

### How to Enable GitHub Pages
1. Go to your GitHub repository: **`https://github.com/<YOUR-USERNAME>/MealBridge`**
2. Click **Settings** (top navigation).
3. In the left sidebar, click **Pages** (under the "Code and automation" section).
4. Under **Build and deployment**:
   - **Source**: Select **`GitHub Actions`** (from the dropdown).
5. Push your code to the `main` branch. The deployment workflow will trigger automatically!

### Automated Deployment Workflow
- The deployment is orchestrated via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).
- **Triggers**: Runs automatically on every push to the `main` branch, or manually via `workflow_dispatch`.
- **Steps**:
  1. Checks out the code (`actions/checkout@v4`).
  2. Sets up Node.js v20 with npm caching.
  3. Installs dependencies using `npm ci`.
  4. Runs typecheck (`tsc --noEmit`) and unit tests (`npm test`).
  5. Builds the production bundle (`npm run build`) with base path `/MealBridge/`.
  6. Deploys artifact directory `dist` to GitHub Pages via official `actions/deploy-pages@v4`.

### Manual Deployment Trigger
To trigger a deployment manually without pushing a commit:
1. Navigate to the **Actions** tab in your repository.
2. Click **Deploy MealBridge to GitHub Pages** in the left sidebar.
3. Click the **Run workflow** dropdown button, select branch `main`, and click **Run workflow**.

### Routing & Static Hosting Considerations
- The application uses `HashRouter` (`createHashRouter`) for 100% reliable static hosting on GitHub Pages subpaths.
- This ensures that page refreshes, direct links (e.g. `/#/food-board`, `/#/tracker`), and browser forward/back buttons work without requiring complex 404 rewrite hacks or server-side redirection rules.

### Troubleshooting
- **Build fails on npm ci**: Ensure `package-lock.json` is committed and up to date with `package.json`.
- **404 on initial page visit**: Ensure GitHub Pages source is set to **GitHub Actions** in repository settings, and check that the first workflow run in the Actions tab completed with a green checkmark.
- **Assets failing to load**: Ensure Vite's base path in `vite.config.ts` matches `/MealBridge/` in production builds.

---

## 9. Authoritative References & Guidelines
1. **FSSAI** — *Food Safety and Standards (Recovery and Distribution of Surplus Food) Regulations, 2019*.
2. **WHO** — *Five Keys to Safer Food Manual for Food Handlers*.
3. **UNEP** — *Food Waste Index Report 2024*.
4. **Youth Red Cross (YRC)** — Principles of Humanitarian Service and Community Health Stewardship.

---

© 2026 MealBridge Project • Developed for SSN Youth Red Cross (YRC) Social Service Initiative
