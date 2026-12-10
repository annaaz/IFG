# Indonesia Finance Group — Product & Inventory Portal

A high-performance Product & Inventory Management Portal built with **Next.js (App Router)**, **React 19**, **TypeScript (strict)**, **Redux Toolkit + RTK Query**, **React Hook Form + Yup**, and **pure Tailwind CSS**. It connects to the public [DummyJSON](https://dummyjson.com) REST API for real product data, featuring a fully synchronized inventory directory and a multi-step product creation wizard.

| | |
|---|---|
| **Live demo (Vercel)** | _Deployment pending — link will be added after `vercel deploy`_ |
| **GitHub repository** | _Repository pending — link will be added after pushing to GitHub_ |
| **Local dev** | `npm install` → `npm run dev` → http://localhost:3000 |

---

## Screenshots

### Inventory directory (`/products`)

Table view with active search, category, and sort filters synced to the URL
(`/products?search=phone&category=smartphones&sort=price_desc&page=1`):

![Products table with filters](docs/screenshots/products-table.png)

Card layout toggle:

![Products card view](docs/screenshots/products-cards.png)

Edit modal with optimistic update + rollback toast:

![Edit product modal](docs/screenshots/products-edit-modal.png)

Mobile slide-out filter drawer (pure Tailwind):

![Mobile filter drawer](docs/screenshots/products-mobile-drawer.png)

### Product creation wizard (`/products/new`)

Step 1 — Basic information:

![Wizard step 1](docs/screenshots/wizard-step1-basic.png)

Step 2 — Pricing & dynamic SKU variations (`useFieldArray`):

![Wizard step 2](docs/screenshots/wizard-step2-pricing.png)

Step 3 — Shipping with conditional fragile-handling fields (`yup.when`):

![Wizard step 3](docs/screenshots/wizard-step3-shipping.png)

Step 4 — Review summary with Edit shortcuts:

![Wizard step 4 review](docs/screenshots/wizard-step4-review.png)

---

## Features

### Inventory directory — `/products`

- Paginated fetching from `GET https://dummyjson.com/products` (RTK Query)
- **3-way state synchronization**: search, category, sort, and page live in the URL query string, Redux Toolkit state, and the RTK Query cache key — refresh or share a link and the exact view is restored
- **300 ms debounced search** against `/products/search?q=…`
- Category dropdown populated dynamically from `/products/categories`
- Sort via DummyJSON `sortBy`/`order` parameters
- Table / card layout toggle, skeleton loading states, empty state
- Mobile slide-out filter drawer built with pure Tailwind CSS
- **Optimistic updates**: delete and update mutate the UI instantly; a simulated 20% write failure triggers automatic rollback plus an error toast with a **Retry** action

### Product wizard — `/products/new`

Four stages driven by `React Hook Form` + `Yup` (`@hookform/resolvers/yup`):

1. **Basic info** — title (3–100 chars), brand, category (API-driven select), description (min 20 chars)
2. **Pricing & SKUs** — base price, stock, discount %, and dynamic `useFieldArray` SKU variations (color, size, `SKU-[A-Z]{3}-[0-9]{4}` format enforced, duplicates rejected by a custom Yup test)
3. **Shipping** — weight, width/height/depth, fragile-handling checkbox; `yup.when` makes the hazardous-material disclaimer and shipping notes (min 10 chars) mandatory when fragile is checked
4. **Review** — full summary with per-step Edit shortcuts; submit posts to `/products/add`

**Draft persistence**: every change is mirrored to a Redux draft slice and `localStorage`; on return, a *"Resume saved product draft?"* prompt offers to restore or discard it.

### Testing

- **Vitest + React Testing Library + MSW**
- Yup schema tests (SKU format, price bounds, fragile conditional logic)
- Redux slice tests (draft save/hydrate, filter updates, optimistic rollback)
- Wizard integration test intercepting `POST /products/add` via MSW
- Coverage target: >80% on schemas, helpers, and slices — currently ~93% statements / 100% slice coverage

---

## Tech stack

| Layer | Technology |
|---|---|
| Framework | Next.js (App Router) + React 19 |
| Types | TypeScript `strict` + `noImplicitAny`, zero `any` |
| Global state | Redux Toolkit (`createSlice`) |
| Server state | RTK Query (`createApi`) with tag invalidation |
| Forms | React Hook Form + Yup resolver |
| Styling | Tailwind CSS v4 only — no component libraries |
| Tests | Vitest, RTL, MSW |

## Getting started

Requires **Node.js 20+**.

```bash
npm install
npm run dev        # http://localhost:3000  (redirects to /products)
```

Other scripts:

```bash
npm test           # vitest run
npm run test:watch # vitest watch mode
npm run test:coverage
npm run build      # production build
npm run lint       # eslint (next/core-web-vitals + typescript)
```

## Project structure

```
src/
  app/                  # App Router pages: /, /products, /products/new
  components/
    products/           # Directory table/cards, filters, drawer, modal, pagination
    wizard/             # StepBasic / StepPricing / StepShipping / StepReview
    toast/              # Toast viewport with retry actions
  hooks/useFilterSync   # URL ↔ Redux ↔ RTK Query synchronization
  lib/                  # debounce, filters, optimistic overlay, wizard draft, schemas
  store/
    api/                # RTK Query productsApi + simulated-failure baseQuery
    slices/             # filters, draft, optimistic, ui
  test/                 # Vitest setup + MSW handlers/server
  types/                # Shared product/wizard types
docs/screenshots/       # README screenshots
```

---

## Technical Rationale & Architecture

### 1. Race condition handling for rapid search input

Three layers prevent stale responses from corrupting the UI:

- **Debounce (300 ms)** — `src/lib/debounce.ts` collapses a burst of keystrokes into a single `onChange({ search, page: 1 })` dispatch. The pending timer is cancelled on unmount, so no dispatch fires after the component is gone.
- **Serialized cache keys** — filters are a single serializable object passed as the RTK Query argument. Each distinct filter set produces a distinct cache key, so a request for `search=iph` and a later request for `search=iphone` are different cache entries; React only subscribes to the *latest* arg, and results for superseded args are simply never rendered.
- **Equality guards in `useFilterSync`** — `filtersEqual` prevents redundant `setFilters` dispatches when the URL and store already agree, and a `skipNextUrlWrite` ref breaks the URL→store→URL feedback loop so `router.replace` doesn't fight user input. `router.replace` (not `push`) keeps filter changes out of browser history.

### 2. State distribution boundaries

| State kind | Owner | Why |
|---|---|---|
| Server data (products, categories) | **RTK Query cache** | Request deduplication, caching, tag-based invalidation, and `isFetching`/`isError` states come for free; server data should never be duplicated into Redux manually |
| Shareable view state (search/category/sort/page) | **URL + `filters` slice mirror** | URL is the durable source of truth (refresh/share restores state); the slice gives synchronous reads during render and a single dispatch point |
| Ephemeral UI state (view toggle, drawer, toasts, edit modal) | **`ui` slice** | Small, client-only, high-frequency — no reason to touch the URL or the API layer |
| In-flight optimistic operations | **`optimistic` slice** | Overlays must be reversible; keeping them separate from the cache lets rollback be a pure removal |
| Form field values | **React Hook Form** | Per-keystroke state stays out of Redux entirely (no re-render cascade through the store); only a debounced snapshot is persisted for draft recovery |
| Draft persistence | **`draft` slice + `localStorage`** | Survives refresh; the slice copy supports the resume prompt while storage survives reloads |

The boundary rule: **Redux holds intent and ephemeral UI; RTK Query holds server truth; RHF holds in-progress input; the URL holds shareable view state.**

### 3. Re-render optimization in `useFieldArray`

- **Stable `field.id` keys** — rows are keyed by RHF's generated `field.id`, not the array index, so appending/removing a variation doesn't remount sibling inputs or lose focus/caret state.
- **Uncontrolled inputs via `register()`** — typing updates the DOM ref, not React state, so keystrokes in a variation row don't re-render `StepPricing` or the wizard at all.
- **Leaf-component isolation** — each wizard step is its own component under `FormProvider`; only the active step is mounted (`{step === 1 && <StepPricing />}`), so field arrays never coexist with unrelated steps.
- **`mode: "onBlur"`** on `useForm` — validation runs on blur/submit rather than every keystroke, avoiding validation churn while typing.
- **Subscription, not `useWatch` per field** — a single `methods.watch()` subscription writes draft snapshots to Redux/localStorage, instead of subscribing each input to the store.

### 4. Optimistic update rollback strategy

Rather than mutating the RTK Query cache (which `updateQueryData` patches would require manual undo for), the UI renders a **derived overlay**:

1. `applyOptimisticDelete` / `applyOptimisticUpdate` push an `OptimisticOperation` — including a full `previous` snapshot — into the `optimistic` slice. The visible list is computed as `applyOptimisticOverlay(apiData, operations)`: deletes filter the row out, updates merge `next` onto the product. The cache itself is never touched.
2. **Success** → `commitOptimistic(id)` removes the operation; tag invalidation (`Products`/`Product`) refetches server truth, which now agrees with the overlay.
3. **Failure** → `rollbackOptimistic(id)` removes the operation; the overlay recomputes from untouched cache data and the UI snaps back to the previous state automatically — rollback is just deletion, so it's idempotent and safe for concurrent operations.
4. A toast carries a `retry` payload (kind + previous product + next body), so **Retry** re-dispatches the identical operation with a fresh operation id.
5. `baseQueryWithSimulatedFailure` intercepts write methods (POST/PUT/DELETE) and returns a 503 for ~20% of calls to exercise this path deterministically in development.

---

## Deployment

Target platform: **Vercel**.

```bash
npm i -g vercel
vercel        # preview deployment
vercel --prod # production → https://<project>.vercel.app
```

The app is fully static-prerenderable (`/`, `/products`, `/products/new` all build as static routes) and calls the public DummyJSON API directly from the client via RTK Query — no API keys or environment variables required.

## License

MIT
