# LumaMerce Commerce Operations

A responsive e-commerce operations workspace with role-based access and practical product, order, customer and insight workflows.

## Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Test workspaces

- Administrator — `admin@lumamerce.local` / `LumaAdmin24`
- Store Manager — `manager@lumamerce.local` / `LumaManager24`
- Sales Lead — `sales@lumamerce.local` / `LumaSales24`
- Inventory Lead — `inventory@lumamerce.local` / `LumaInventory24`
- Customer Support — `support@lumamerce.local` / `LumaSupport24`

The selected workspace controls which navigation routes are available. The application shell is hidden until successful sign-in, and Sign out clears the session.

## Main features

- Product catalog with local product imagery, search, category filters, stock indicators, add/edit/detail flows
- Order management with filters, order details, status progression and creation
- Customer directory with profiles, segments and creation
- Insights dashboard with performance metrics and CSV export
- About and Features information on the sign-in page
- Responsive layouts without overlapping dashboard panels
- Light/dark theme
- Git history included in the project archive
