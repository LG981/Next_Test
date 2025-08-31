# Parts Exchange Board — Do’s & Don’ts (Next.js Perf Playbook)

Purpose: strict rules so devs & AI agents avoid perf foot-guns. Keep it short, unambiguous, and app-wide.

---

## 0) Defaults (apply everywhere)
**DO**
- Default to Server Components and static/ISR pages.
- Keep client JS to small, leaf islands only.
- Set explicit performance budgets (LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1; client JS ≤ 80KB gz per public page).

**DON’T**
- Put `"use client"` on layouts/pages.
- Add a dependency without checking size and necessity.

---

## 1) Architecture & Routing
**DO**
- Split routes into `(public)` browse and `(account)` dashboard.
- Make public category, search shells, and listing detail pages static with ISR.
- Use route groups to isolate dynamic features to the dashboard only.

**DON’T**
- Read cookies/headers in public pages/layouts.
- Put global providers/auth in the root that force hydration everywhere.

---

## 2) Data Fetching & Caching
**DO**
- Fetch in parallel; use time- or tag-based revalidation.
- Precompute & cache facet counts and common aggregates on write or on schedule.
- Stream results with loading boundaries (server-driven).

**DON’T**
- Use `no-store` by default.
- Chain serial fetches that create waterfalls.
- Recount facets on every request.

---

## 3) Search, Filters & Results
**DO**
- Use page-number pagination for public SEO pages; cursor pagination for dashboards.
- Debounce client filter inputs; keep the first render static.
- Offer “Near me” only after explicit user opt-in; default sort must be static (e.g., newest).

**DON’T**
- Infinite-scroll on SEO pages.
- Make browse pages dynamic just to support geo features.

---

## 4) Images & Media
**DO**
- Preprocess images at upload into 3–4 widths (WebP/AVIF + fallback) and serve via CDN.
- Use thumbnails on grids; cap rendered dimensions.
- Mark the true LCP image on listing detail as highest priority; others lazy.

**DON’T**
- Optimize on-the-fly for high-traffic grids if files are already optimized.
- Ship original multi-MB photos on cards.

---

## 5) Fonts & Styles
**DO**
- Self-host fonts; subset; limit to 1–2 weights; ensure zero CLS.
- Use CSS Modules/Tailwind/compiled styles.

**DON’T**
- Load Google Fonts at runtime.
- Use runtime CSS-in-JS globally on public pages.

---

## 6) Client JS & Bundles
**DO**
- Enforce “islands only” interactivity; lazy-load heavy widgets.
- Tree-shake icon/utility libs; prefer per-module imports.
- Audit bundles on every PR; fail CI if budgets exceeded.

**DON’T**
- Import whole UI kits/icon packs globally.
- Hydrate non-interactive chrome.

---

## 7) Navigation & Prefetch
**DO**
- Keep prefetch ON for primary nav.
- Turn prefetch OFF for large result grids and low-intent links.

**DON’T**
- Prefetch hundreds of listing pages in view.

---

## 8) Middleware, Auth & Security
**DO**
- Scope middleware with `matcher` to dashboard/auth/write paths only.
- Rate-limit and bot-filter write endpoints (post/edit listing, messaging).

**DON’T**
- Run middleware on all routes or static assets.
- Leave write APIs without abuse protection.

---

## 9) Database & Infra
**DO**
- Use serverless-friendly drivers/connection pooling.
- Add compound indexes for top queries (device, model, condition, price, region).
- Denormalize small read-heavy fields to avoid N+1 on grids.

**DON’T**
- Open new DB connections per request.
- Scan unindexed tables or loop per-row queries.

---

## 10) Realtime & Notifications
**DO**
- Use sockets/SSE only in dashboard (seller chat, status updates).
- Provide a single optional “New listings” channel if needed.

**DON’T**
- Hold realtime connections on anonymous browse pages.

---

## 11) CDN & Caching Headers
**DO**
- Serve hashed static assets with long-term immutable caching.
- Set sensible `s-maxage` on cacheable API/search responses.

**DON’T**
- Short-TTL everything or rely only on browser cache.

---

## 12) Third-Party Scripts
**DO**
- Load analytics/chat after interaction or idle.
- Review 3P scripts quarterly; remove unused.

**DON’T**
- Use synchronous/early scripts on public pages.
- Add A/B frameworks that block rendering.

---

## 13) SEO & Content
**DO**
- SSG category/brand/model landing pages with stable, canonical pagination URLs.
- Render core list content server-side for crawlability.

**DON’T**
- Hide primary content behind client-only rendering.
- Generate volatile querystring URLs for the same content.

---

## 14) Accessibility & DOM Health
**DO**
- Paginate long tables; virtualize very long dashboard lists.
- Keep list items shallow in DOM depth.

**DON’T**
- Render thousands of nodes per view.
- Nest interactive elements inside each other.

---

## 15) Build, Benchmarking & Ops
**DO**
- Measure on production builds/deployments; track LCP/INP/CLS from RUM.
- Keep browser source maps off by default in prod; keep server maps private.
- Gate merges on Web Vitals and bundle budgets.

**DON’T**
- Benchmark in dev mode.
- Allow silent bundle creep across releases.

---

## 16) Parts Exchange Defaults (one-look rules)
- Public browse = static + ISR, thumbnails, selective prefetch, minimal JS.
- Listing detail = static + quick revalidation on edits; hero prioritized; rest lazy.
- Search = static shell; server parallel fetch + stream; cached facets.
- Dashboard = dynamic where needed; sockets for chat/status only; paginated/virtualized tables.
- Uploads = direct to storage; preprocess sizes; CDN delivery; never serve originals on grids.
- Middleware/auth/rate-limit = scoped to write and dashboard paths only.

---
