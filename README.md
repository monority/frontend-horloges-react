# ⌚ HORLOGÉ — Luxury Watch E-Commerce (showcase)

A premium watch e-commerce **demonstration** website: curated timepieces served live from the public [DummyJSON](https://dummyjson.com) API, with a simulated auth, cart and checkout flow. No backend, no real payments, no personal data — everything stays in your browser.

## ✨ Features

- 🎬 Smooth animations (Framer Motion + Lenis smooth scroll)
- 🔍 Product search with debounce, price/category filters and URL-synced state
- 🛒 Cart with quantity management, free-shipping threshold and simulated checkout
- ❤️ Favorites/wishlist, persisted across reloads
- 📱 Fully responsive (mobile menu, filter drawer)
- ♿ WCAG-minded: skip link, visible focus, AA contrast for meaningful text, reduced-motion support, dialog semantics
- 🔎 SEO: per-page meta/canonical/OG, JSON-LD (Product, Organization, WebSite, Breadcrumb, ItemList), sitemap
- 🔐 Strict CSP + security headers (dev and production)

## 🛠️ Tech Stack

- **React 19** + TypeScript (strict)
- **Vite 6** — build tool
- **Tailwind CSS 3** — styling
- **Framer Motion 12** — animations
- **React Router 7** — routing (all 21 pages lazy-loaded)
- **Zustand 5** — state management with persisted cart/session
- **Lenis** — smooth scroll
- **Vitest** — unit testing · **Playwright** — E2E testing
- **ESLint 9** (typescript-eslint) + **Prettier** + **Husky** — quality gates

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🧪 Testing & quality

```bash
npm test          # unit tests
npm run test:ui   # unit tests with UI
npm run test:e2e  # Playwright E2E (builds + serves the app itself)
npm run lint      # ESLint (JS + TS)
npm run type-check
npm run format    # Prettier
```

The pre-commit hook runs ESLint + Prettier on staged files. CI runs lint, type-check, build, unit tests, E2E and Lighthouse on every push.

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/          # Shared UI (ProductCard, Stars, icons, Toast, PageMeta…)
│   ├── auth/        # AuthShell (shared Login/Register shell)
│   ├── checkout/    # OrderSummary (shared Cart/Payment)
│   └── layout/      # Layout, Nav, Footer
├── config/          # Guards + shared constants
├── data/            # Demo fixtures (demo users, demo reviews, categories)
├── pages/
│   ├── home/        # Counter, Marquee, ParallaxSection, SectionHeading
│   ├── product/     # ZoomImage, ProductTabs, ReviewsSection
│   ├── shop/        # FilterGroup, FilterList
│   └── …            # 21 route pages
├── hooks/           # useAsync, useProducts, useCategories, useImageFallback
├── services/        # productService (DummyJSON), categoryService
├── store/           # Zustand store (auth, cart, toast)
├── utils/           # format, sortFilter, lenis
└── types/           # TypeScript types
```

## 📜 License

MIT

---

© 2026 monority. All rights reserved.
