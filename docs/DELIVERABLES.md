# Project Deliverables

## 1) High-level architecture diagram (text)
```
[Client (Next.js)]
   |  SSR/ISR + API calls
   v
[API Gateway (Express + TS)] ---> [PostgreSQL (Prisma)]
   |        |                 \
   |        |                  -> [Redis cache]
   |        -> [bKash Payment Service]
   |        -> [Steadfast Courier Service]
   |        -> [S3/Local Storage]
   v
[Admin Panel (Next.js route group)]
```

## 2) Database schema overview
- Customers, Admin users, Audit logs
- Catalog: Categories, Brands, Products, Variants, Images, Tags
- Orders: Orders, Order items, Payment transactions
- Promotions: Coupons, Banners
- CMS: Content pages
- Settings: Storefront settings

## 3) API endpoints list (grouped)
### Checkout & Payments
- `POST /api/checkout/session`
- `POST /api/checkout/bkash/execute`
- `POST /api/checkout/bkash/webhook`

### Admin
- `POST /api/admin/login`
- `POST /api/admin/logout`
- `POST /api/admin/orders/:orderId/steadfast`
- `POST /api/admin/orders/:orderId/sync`

### Catalog
- `GET /api/catalog/products`
- `GET /api/catalog/products/:slug`

### Orders
- `GET /api/orders/me`

### Settings
- `GET /api/settings/storefront`
- `PUT /api/settings/storefront`

## 4) Frontend pages/components list
### Pages
- Home (`/`)
- Product list (`/products`)
- Product detail (`/products/[slug]`)
- Cart (`/cart`)
- Checkout (`/checkout`)
- Account (`/account`)
- Admin dashboard (`/admin`)

### Components
- Header (sticky, mega menu)
- Footer (newsletter + trust badges)
- Consent banner

## 5) Admin panel sections list
- Orders
- Products
- Marketing
- Analytics
- Theme Settings
- Courier management

## 6) Implementation modules (backend)
- Payments: `PaymentService` (bKash flow)
- Courier: `CourierService` (Steadfast create/sync)
- Orders: `OrderService` (order lifecycle + payment capture)
- Settings: Storefront theming + tracking IDs

## 7) Step-by-step run instructions
1. Copy `apps/api/.env.example` to `apps/api/.env`.
2. Run `docker compose up`.
3. Run `npm run db:migrate` and `npm run db:seed`.
4. Access storefront at `http://localhost:3000`.
5. Access API docs at `http://localhost:4000/docs`.
