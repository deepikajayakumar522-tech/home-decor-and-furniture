# home-decor-and-furniture — Project Plan (Electronics Theme)

> **Week 2 Deliverable (Flow 1: E-commerce Website)**  
> **Store / Repo Name:** `home-decor-and-furniture`  
> **Theme:** Electronics (Smartphones, Laptops, Audio, Wearables, Smart Home, Accessories)  
> **Stack:** React (Vite + Tailwind + shadcn/ui) · Express · Prisma (SQLite) · Zod · bcrypt + JWT httpOnly Cookie · Vitest + Supertest  
> **Status:** Planning complete — no application code added in Week 2.

---

## 1. Domain Mapping (Flow 1 E-commerce → Electronics Theme)

How each generic ShopEase (Flow 1) concept maps to our Electronics store (`home-decor-and-furniture`):

| Generic E-commerce Concept | Electronics Store Mapping |
| --- | --- |
| **Store / Brand** | `home-decor-and-furniture` — Online Electronics & Gadgets Store |
| **Target Users** | Tech shoppers (Students, Working Professionals, Gamers, Home Users) & Store Admin |
| **Catalog (`Product`)** | Consumer electronics with specs, warranty notes, brand/model name, price (`₹`), and live stock count |
| **Categories** | `Smartphones`, `Laptops`, `Audio`, `Wearables`, `Smart Home`, `Accessories` |
| **Sample Products (Seed)** | 5G Pro Smartphone, Ultrabook 14", Wireless ANC Headphones, AMOLED Smart Watch, Wi-Fi Security Camera, 65W GaN Charger, Mechanical Keyboard, Portable Bluetooth Speaker, etc. (12+ items in Week 6) |
| **Core Entity: `User`** | Customer (`USER`) browsing/buying gadgets & Store Manager (`ADMIN`) managing stock/catalog |
| **Core Entity: `CartItem`** | Selected gadgets & quantities saved in the logged-in user's persistent database cart |
| **Core Entity: `Order` / `OrderItem`** | Completed electronics purchase with delivery address, status, and frozen `priceAtPurchase` snapshot |
| **Core Transaction** | Atomic 3-step checkout that checks/decrements gadget stock in `prisma.$transaction` to prevent overselling |
| **Stretch Additions** | Saved Wishlist, Customer Reviews & Ratings, Multer Product Photo Upload, 3D Gadget Viewer, `/api/stats` |

---

## 2. Pages List & UI Types

### Five Core UI Types (Quick Reference)
| UI Type | Purpose | Example in Our App |
| --- | --- | --- |
| **Landing** | Introduces the brand, highlights featured electronics, and guides users to shop | Home (`/`) |
| **Listing** | Displays multiple items with search, filter, sort, and pagination | Product List (`/products`), Cart (`/cart`), Order History (`/orders`) |
| **Detail** | Shows complete information and actions for one item | Product Detail (`/products/:id`), Order Confirmation |
| **Form** | Collects and validates structured user input | Login/Register (`/login`), Checkout (`/checkout`), Admin Add/Edit Product |
| **Dashboard** | Management screen for viewing, creating, editing, and deleting records | Admin Manage Products (`/admin/products`) |

### Page List
| # | Page | Route | UI Type | Auth Required | Scope |
| --- | --- | --- | --- | --- | --- |
| 1 | Home | `/` | Landing | Public | MVP |
| 2 | Product List | `/products` | Listing | Public | MVP |
| 3 | Product Detail | `/products/:id` | Detail | Public | MVP |
| 4 | Cart | `/cart` | Listing | Logged-in User | MVP |
| 5 | Checkout (3-step) | `/checkout` | Form | Logged-in User | MVP |
| 6 | Order Confirmation | `/orders/:id` (or inline after checkout) | Detail | Logged-in User | MVP |
| 7 | Order History | `/orders` | Listing | Logged-in User | MVP |
| 8 | Login / Register | `/login` | Form | Public | MVP |
| 9 | Manage Products | `/admin/products` | Dashboard | Admin Only | MVP |
| 10 | Not Found | `*` | Detail | Public | MVP |
| 11 | Wishlist | `/wishlist` | Listing | Logged-in User | Stretch |
| 12 | Product Reviews | Inside `/products/:id` | Form + Listing | Logged-in User | Stretch |

---

## 3. Wireframes (Low-Fidelity)

> Tip: You can also sketch these 3 screens on paper or free Figma to show your mentor during Week 2 check-off.

### A. Product List (`/products`)
```text
+-------------------------------------------------------------------+
| Navbar: [home-decor-and-furniture]  Home Products Cart(2) Login   |
|                                            [API & DB Connected]   |
+-------------------------------------------------------------------+
| [ Search electronics...        ]  [Category: All v] [Sort: New v] |
+-------------------------------------------------------------------+
| +---------------+ +---------------+ +---------------+ +---------+ |
| | [Product Img] | | [Product Img] | | [Product Img] | | [Img]   | |
| | [Audio]       | | [Laptops]     | | [Phones]      | | [...]   | |
| | Wireless ANC  | | Ultrabook 14" | | Pro Phone 5G  | | ...     | |
| | Headphones    | | 16GB / 512GB  | | 256GB         | |         | |
| | ₹7,999        | | ₹64,999       | | ₹49,999       | |         | |
| | [Quick View]  | | [Quick View]  | | [Quick View]  | |         | |
| | [Add to Cart] | | [Add to Cart] | | [Add to Cart] | |         | |
| +---------------+ +---------------+ +---------------+ +---------+ |
|                                                                   |
|           [ <- Previous ]   Page 1 of 3   [ Next -> ]             |
+-------------------------------------------------------------------+
| Footer: home-decor-and-furniture · Electronics Store              |
+-------------------------------------------------------------------+
```

**Electronics Categories (for seed data & filters):**
- `Smartphones`
- `Laptops`
- `Audio`
- `Wearables`
- `Smart Home`
- `Accessories`

### B. Product Detail (`/products/:id`)
```text
+-------------------------------------------------------------------+
| Navbar: [home-decor-and-furniture]  Home Products Cart(2) Login   |
+-------------------------------------------------------------------+
| <- Back to Products                                               |
|                                                                   |
| +---------------------------+   [Audio]                           |
| |                           |   Pulse Pro Wireless Headphones     |
| |                           |   ₹7,999                            |
| |    Large Product Image    |   Status: In Stock (14 left)        |
| |                           |                                     |
| |                           |   Description & Key Specs:          |
| +---------------------------+   Active noise cancellation, 40h    |
|                                 battery, Bluetooth 5.3, USB-C.    |
|                                                                   |
|                                 Qty: [ - ] [ 1 ] [ + ]            |
|                                 [       Add to Cart       ]       |
+-------------------------------------------------------------------+
| (Stretch: Customer Reviews Section)                               |
+-------------------------------------------------------------------+
```

### C. Checkout — 3-Step Flow (`/checkout`)
```text
+-------------------------------------------------------------------+
| Navbar: [home-decor-and-furniture]  Home Products Cart(2) User    |
+-------------------------------------------------------------------+
| Checkout:   (1) Address  --->  (2) Payment  --->  (3) Review      |
+----------------------------------------+--------------------------+
| Step Content Area                      | Order Summary            |
|                                        | ------------------------ |
| [Step 1: Delivery Address]             | Wireless Headphones x1   |
|  Full Name:    [__________________]    |                  ₹7,999  |
|  Phone:        [__________________]    | Smart Watch x1           |
|  Address:      [__________________]    |                  ₹4,499  |
|                [__________________]    | ------------------------ |
|  City / PIN:   [_________] [______]    | Subtotal:       ₹12,498  |
|                                        | Tax (5%):          ₹625  |
| [Step 2: Mock Payment Form]            | Total:          ₹13,123  |
|  * Demo only — never enter real cards  |                          |
|  Card Holder:  [__________________]    |                          |
|  Card Number:  [4242 •••• •••• 4242]   |                          |
|  Expiry / CVV: [MM/YY]  [CVV]          |                          |
|                                        |                          |
| [Step 3: Review & Confirm]             |                          |
|  Shows address, masked card & items    |                          |
|                                        |                          |
|       [ Back ]       [ Next / Place Order ]                       |
+----------------------------------------+--------------------------+
```

---

## 4. Entity Relationship Diagram (Mermaid ERD — 5 MVP Tables)

Wishlist and Review are intentionally **excluded** from the MVP ERD (marked as **Stretch**).

```mermaid
erDiagram
    User {
        int id PK
        string name
        string email UK
        string passwordHash
        string role "USER | ADMIN (default: USER)"
        datetime createdAt
    }

    Product {
        int id PK
        string name
        string slug UK
        string description
        float price
        int stock
        string category
        string imageUrl
        datetime createdAt
    }

    CartItem {
        int id PK
        int userId FK
        int productId FK
        int quantity
    }

    Order {
        int id PK
        int userId FK
        float total
        string status "PENDING | CONFIRMED | SHIPPED | CANCELLED"
        string address
        datetime createdAt
    }

    OrderItem {
        int id PK
        int orderId FK
        int productId FK
        int quantity
        float priceAtPurchase
    }

    User ||--o{ CartItem : "has"
    Product ||--o{ CartItem : "added to"
    User ||--o{ Order : "places"
    Order ||--o{ OrderItem : "contains"
    Product ||--o{ OrderItem : "snapshot in"
```

**Key Constraints & Notes:**
- `CartItem` has a **unique composite key** on `(userId, productId)` so the same product appears only once per user's cart (quantity increments instead).
- `OrderItem.priceAtPurchase` stores a **snapshot of the product price** when the order is placed, so later price edits do not rewrite past order totals.
- `Product.stock` must never go below `0` — validated inside a Prisma `$transaction` during checkout.
- `User.passwordHash` is **never** returned in any API response.
- **Indexes (Week 13):** Add `@@index([category])`, `@@index([price])`, `@@index([createdAt])` on `Product` and `@@index([userId])` on `Order`.

---

## 5. API Endpoint Table

Base URL: `/api` (Express on port `5000`, proxied from Vite on `:5173`).  
Auth uses an **httpOnly JWT cookie** (`credentials: 'include'` on fetch, `credentials: true` in CORS).

### Health
| Method | Path | Auth | Request Body / Query | Success Response | Error Codes |
| --- | --- | --- | --- | --- | --- |
| `GET` | `/api/health` | Public | — | `200` `{ ok: true, db: "connected" }` *(DB check added Wk 6)* | `500` DB unreachable |

### Auth (Week 9)
| Method | Path | Auth | Request Body / Query | Success Response | Error Codes |
| --- | --- | --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | `{ name, email, password }` | `201` `{ user: { id, name, email, role } }` + sets httpOnly cookie | `400` Zod error, `409` email exists |
| `POST` | `/api/auth/login` | Public | `{ email, password }` | `200` `{ user: { id, name, email, role } }` + sets httpOnly cookie | `400` Zod error, `401` invalid credentials |
| `POST` | `/api/auth/logout` | Public | — | `200` `{ ok: true }` + clears cookie | — |
| `GET` | `/api/auth/me` | Required | — | `200` `{ user: { id, name, email, role } }` | `401` missing/invalid cookie |

### Products (Weeks 3, 5, 6, 7, 8, 10)
| Method | Path | Auth | Request Body / Query | Success Response | Error Codes |
| --- | --- | --- | --- | --- | --- |
| `GET` | `/api/products` | Public | `?q=&category=&sort=&page=&limit=` (`sort`: `price_asc` \| `price_desc` \| `newest`) | `200` `{ items, total, page, pages }` *(from Wk 7; flat array in Wks 3–6)* | `400` invalid query params |
| `GET` | `/api/products/:id` | Public | — | `200` `{ id, name, slug, description, price, stock, category, imageUrl, createdAt }` | `400` bad id, `404` not found |
| `POST` | `/api/products` | Admin | `{ name, slug?, description, price, stock, category, imageUrl }` | `201` created product | `400` Zod field errors, `401`, `403` |
| `PATCH` | `/api/products/:id` | Admin | Partial product fields | `200` updated product | `400` Zod field errors, `401`, `403`, `404` |
| `DELETE` | `/api/products/:id` | Admin | — | `204` No Content | `401`, `403`, `404` |

### Cart (Week 11 — Database-Backed)
| Method | Path | Auth | Request Body / Query | Success Response | Error Codes |
| --- | --- | --- | --- | --- | --- |
| `GET` | `/api/cart` | Required | — | `200` `{ items: [...with product], subtotal, tax, total }` | `401` |
| `POST` | `/api/cart` | Required | `{ productId, quantity }` (`quantity >= 1`) | `201` updated cart item | `400` Zod / exceeds stock, `401`, `404` product |
| `PATCH` | `/api/cart/:productId` | Required | `{ quantity }` (`quantity >= 1`) | `200` updated cart item | `400` Zod / exceeds stock, `401`, `404` item |
| `DELETE` | `/api/cart/:productId` | Required | — | `204` No Content | `401`, `404` item |

### Orders (Week 12 — Transactional Checkout)
| Method | Path | Auth | Request Body / Query | Success Response | Error Codes |
| --- | --- | --- | --- | --- | --- |
| `POST` | `/api/orders` | Required | `{ address }` *(server reads cart & prices from DB)* | `201` `{ order: { id, total, status, address, createdAt, items } }` | `400` empty cart / invalid address, `401`, `409` insufficient stock |
| `GET` | `/api/orders` | Required | — | `200` list of logged-in user's orders (with `items` + `product`) | `401` |
| `GET` | `/api/orders/:id` | Required (owner or Admin) | — | `200` single order with items | `401`, `403` not owner, `404` not found |

> **Migration note from Week 1:** Week 1's temporary `POST /api/orders` stores `{ name, phone, address, items, total }` in memory. In Week 12, it will be upgraded to require auth, ignore client-supplied prices/totals, read the user's DB `CartItem` rows inside `prisma.$transaction`, verify and decrement stock, record `priceAtPurchase`, create `Order` + `OrderItem`, and clear the cart.

---

## 6. MVP vs Stretch Scope

### MVP (Required for Full Marks)
- [ ] **Week 1:** Monorepo (`client/` + `server/`), `GET /api/health`, Navbar badge, `.gitignore`, `.env.example`, `project-brief.md`
- [ ] **Week 2:** `plan.md` with pages, wireframes, 5-table Mermaid ERD, API table, MVP vs Stretch, design decisions
- [ ] **Week 3:** Reusable React components (`Navbar`, `Footer`, `Layout`, `ProductCard`), Tailwind responsive grid, temporary `GET /api/products`
- [ ] **Week 4:** `shadcn/ui` components + MCP, `useEffect` fetch with loading/error states, client search & category filter, Quick View dialog
- [ ] **Week 5:** React Router pages (`/`, `/products`, `/products/:id`, `/cart`, `/login`, `*`), `GET /api/products/:id`, controlled Login/Register validation → **Gate 1 (`v1-frontend`)**
- [ ] **Week 6:** Prisma SQLite setup, `Product` model, seed 12+ electronics products, DB-backed product routes, DB health check
- [ ] **Week 7:** Server-side search (`?q=`), category filter, sort, pagination (`skip`/`take`), debounced React search (400 ms)
- [ ] **Week 8:** Zod validation, `POST`/`PATCH`/`DELETE /api/products`, `/admin/products` CRUD UI with `AlertDialog` delete confirm, `feedback.md` → **Gate 2 (Mid-Term)**
- [ ] **Week 9:** `User` model + seed (1 Admin, 1 User), bcrypt + JWT httpOnly cookie auth, `AuthContext`, `ProtectedRoute`
- [ ] **Week 10:** `requireAuth` + `requireAdmin` middleware, `CartItem` / `Order` / `OrderItem` models, security review
- [ ] **Week 11:** Database-backed cart (`/api/cart`), Add to Cart buttons, Navbar badge, toast (`sonner`), Cart page with subtotal + 5% tax + total
- [ ] **Week 12:** 3-step checkout, atomic `prisma.$transaction` order creation (409 on short stock), Order Confirmation & Order History → **Gate 3 (`v2-mvp`)**
- [ ] **Week 13:** Hardening (`helmet`, rate-limit on `/api/auth/*`, global error handler, JSON 404), ErrorBoundary, Skeleton loaders, dark/light mode, accessibility + Lighthouse
- [ ] **Week 14:** Vitest + Supertest (8+ integration tests with `.env.test`), final security audit, `checklist.md`, full `README.md` → **Gate 4 (Release Candidate)**
- [ ] **Week 15:** Fresh-clone test, 3-minute demo video, 5 slides, live demo & viva

### Stretch (Optional — Only After Weeks 1–12 Are Complete)
- [ ] Wishlist (`Wishlist` table + save/unsave button)
- [ ] Product reviews & star ratings (`Review` table)
- [ ] Multer local product image upload (for admin)
- [ ] 3D product viewer (e.g., interactive model preview)
- [ ] Admin `/api/stats` endpoint (revenue, orders, low-stock count)
- [ ] Free cloud deployment (Vercel client + Render server + Neon/Supabase Postgres)

---

## 7. Key Design Decisions & Risk Review (`/grill-me` Prep)

These cover the core edge cases flagged in the Week 2 Student Guidance Document:

1. **What if a product's price changes after a customer orders?**
   - Each `OrderItem` stores `priceAtPurchase` at checkout time. Historical orders always show what the customer actually paid, never the new catalog price.
2. **How do we stop stock from going negative (e.g., two users buy the last item at once)?**
   - Inside `prisma.$transaction`, we re-check each product's stock and perform a conditional atomic decrement (`where: { id, stock: { gte: item.quantity } }`, `data: { stock: { decrement: item.quantity } }`). If any item fails, the entire transaction rolls back and returns **HTTP `409 Conflict`**.
3. **Should we trust prices or totals sent by the browser?**
   - **No.** `POST /api/orders` ignores any client-provided `price` or `total` and computes subtotal, 5% tax, and total strictly from database records on the server.
4. **Guest cart vs logged-in cart?**
   - For MVP simplicity, the persistent cart requires login (`/api/cart` protected by `requireAuth`). Unauthenticated users who click **Add to Cart** are prompted to log in. Merging a `localStorage` guest cart on login is out of scope for one semester.
5. **Who can create, edit, or delete products?**
   - Only users with `role === 'ADMIN'`, enforced server-side by `requireAuth` + `requireAdmin` (never just by hiding the UI link). Normal users receive `403 Forbidden`; logged-out requests receive `401 Unauthorized`.
6. **Can a user view someone else's order?**
   - **No.** `GET /api/orders` filters strictly by `userId = req.user.id`. `GET /api/orders/:id` checks ownership (or `ADMIN` role) and returns `403` otherwise.
7. **Mock payment safety?**
   - Checkout Step 2 is a clearly labeled **demo/mock card form**. We never store card numbers, CVVs, or send them to any external payment processor or database table.
8. **Scope control for 15 weeks (3 hrs/week)?**
   - Only 5 core tables in MVP; Wishlist, Reviews, file uploads, 3D viewer, and cloud deployment stay strictly in Stretch.
   - If falling behind, cut in order: (1) Stretch items, (2) animations/skeletons/dark mode, (3) extra fields. Never cut the database, auth, cart, transactional checkout, or tests.

---

## 8. Week 2 Checkpoint
- [x] Domain mapping defined (Flow 1 E-commerce → Electronics)
- [x] Page list defined (Home, Product List, Product Detail, Cart, Checkout, Order History, Login/Register, Admin)
- [x] UI types documented (Landing, Listing, Detail, Form, Dashboard)
- [x] Wireframes created for Product List, Product Detail, and Checkout
- [x] Mermaid ERD created with 5 MVP tables (`User`, `Product`, `CartItem`, `Order`, `OrderItem`)
- [x] API endpoint table documented (Health, Auth, Products, Cart, Orders)
- [x] MVP vs Stretch scope separated
- [x] Key edge-case decisions recorded
- [ ] Run interactive `/grill-me` review (optional — say the word to start!)
- [ ] Commit & push (PowerShell): `git add plan.md; git commit -m "Week 2: add plan.md with domain mapping, wireframes, ERD, and API table"; git push`
