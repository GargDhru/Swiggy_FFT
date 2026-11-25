# Swiggy Campus Circle

**Swiggy Food for Thought 2026–27 — Product Prototype**

Swiggy Campus Circle is a campus-specific food ordering ecosystem built for Indian college students (18–25) to discover affordable meals, coordinate group orders, split bills automatically, and batch-collect orders at campus pickup bays.

---

## Core Pages & Features

1. **Landing Page (`/`)** — Product hero with interactive group-order preview, popular campus dishes, 4-pillar overview, how-it-works, business impact summary, and FAQ.
2. **Student Dashboard (`/dashboard`)** — Overview cards, weekly order activity chart (Recharts), active group orders, available student deals, recent orders, and popular campus restaurants.
3. **Food Discovery & Cart (`/explore`)** — Search, category chips, budget filters (Under ₹99 / ₹149 / ₹199 / Premium), Veg Only, Rating 4.5+, Campus Pickup filter, and instant cart with student discount calculation.
4. **Group Ordering (`/groups` & `/groups/:groupId`)** — Create a group circle, generate a simulated invite link, simulate friends joining, add/remove items per member, and complete group checkout.
5. **Automatic Bill Splitting** — Deterministic rupee-accurate split engine (`src/utils/billSplit.ts`) supporting **Split by Items** and **Split Equally**, guaranteeing the sum of individual shares always equals the final group total.
6. **Smart Campus Pickup (`/pickup`)** — Configurable demo campus pickup bays (Main Gate, Library Entrance, Hostel Block A, SAC), time slots, status timeline, and QR-style pickup pass.
7. **Student Deals (`/deals`)** & **Rewards (`/rewards`)** — Demo offers and Circle Points loyalty redemption.
8. **AI Food Buddy (`/food-buddy`)** — Deterministic local rule-based meal recommendation engine grounded in sample menu data with direct Add-to-Cart actions.
9. **Order History & Tracking (`/tracking`)** — Milestone timeline with manual stage simulation.
10. **Business Pilot Dashboard (`/business`)** — Competition evaluation view with KPIs, weekly volume & AOV charts, and campus comparison table (clearly labeled as illustrative pilot data).

---

## Architecture & Swiggy MCP Separation

- `src/services/swiggyMcpService.ts` isolates Swiggy MCP capabilities (Restaurant Discovery, Menu & Pricing Sync, Cart & Group Order Sync, Fulfilment Tracking) from local mock data (`src/data/mockData.ts`).
- When `VITE_SWIGGY_MCP_URL` is not configured, the app runs cleanly on local sample data and `localStorage` persistence (`src/services/storageService.ts`).

---

## Running Locally

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```
