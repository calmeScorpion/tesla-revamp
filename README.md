# Tesla Revamp

A production-grade, Tesla-inspired web application featuring a cinematic dark-first design, smooth Framer Motion animations, and a full-stack architecture powered by Next.js 14, TypeORM, and PostgreSQL.

---

## Tech Stack

### Frontend

- **Next.js 14** - App Router with server and client components
- **TypeScript** - Strict mode, zero `any`
- **Tailwind CSS** - Custom design tokens (dark theme, Tesla red accents, glassmorphism)
- **Redux Toolkit** - RTK Query for API data fetching, slice-based state management
- **Framer Motion** - Scroll-triggered animations, page transitions, interactive UI

### Backend

- **Next.js API Routes** - RESTful endpoints using App Router route handlers
- **TypeORM** - ORM with PostgreSQL, entity decorators, repository pattern
- **Zod** - Runtime schema validation on all API inputs
- **PostgreSQL 16** - Relational database with connection pooling

### DevOps

- **Docker & Docker Compose** - Containerized app + database
- **Environment-based config** - `.env` files with Zod validation

---

## Prerequisites

Before running this project, make sure you have the following installed:

| Tool | Version | Purpose |
|------|---------|---------|
| [Node.js](https://nodejs.org/) | 20+ | JavaScript runtime |
| [npm](https://www.npmjs.com/) | 10+ | Package manager (comes with Node.js) |
| [Docker Desktop](https://www.docker.com/products/docker-desktop/) | Latest | Runs PostgreSQL in a container |

> **Note:** Docker is the recommended way to run PostgreSQL. If you prefer a local PostgreSQL installation (v16+), you can skip Docker and configure the connection string manually.

---

## Quick Start

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd Tesla_Revamp
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

```bash
cp .env.example .env
```

The default `.env` values work out of the box with the Docker setup:

```env
DATABASE_URL=postgresql://tesla_user:secret@localhost:5432/tesla_db
NODE_ENV=development
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

If you're using a custom PostgreSQL instance, update `DATABASE_URL` with your credentials.

---

## Running the Backend (Database)

### Option A: Docker (Recommended)

Start the PostgreSQL container:

```bash
npm run docker:up
```

This runs `docker-compose up -d` which starts a PostgreSQL 16 container with:
- **Database:** `tesla_db`
- **User:** `tesla_user`
- **Password:** `secret`
- **Port:** `5432`
- **Health check:** Auto-waits until PostgreSQL is ready

Verify it's running:

```bash
docker ps
```

You should see a `postgres:16-alpine` container with status `healthy`.

To stop the database:

```bash
npm run docker:down
```

### Option B: Local PostgreSQL

If you have PostgreSQL installed locally:

1. Create the database and user:

```sql
CREATE USER tesla_user WITH PASSWORD 'secret';
CREATE DATABASE tesla_db OWNER tesla_user;
```

2. Ensure `DATABASE_URL` in `.env` points to your local instance.

---

## Seeding the Database

Once PostgreSQL is running, populate it with 6 Tesla vehicle models:

```bash
npm run seed
```

This creates:
- **6 cars** - Model S, Model 3, Model X, Model Y, Cybertruck, Roadster
- **Each car includes:** 2-3 variants, 3-5 exterior colors, and gallery images
- The seed script is idempotent (safe to run multiple times; skips existing records)

Expected output:

```
Seeding database...
Seeded: Model S
Seeded: Model 3
Seeded: Model X
Seeded: Model Y
Seeded: Cybertruck
Seeded: Roadster
Seeding complete!
```

---

## Running the Frontend (Development Server)

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The dev server provides:
- Hot module replacement (instant UI updates on save)
- TypeScript type checking
- API routes served at `/api/*`

---

## Running for Production

### Option A: Local Production Build

```bash
npm run build
npm run start
```

The app will be available at [http://localhost:3000](http://localhost:3000).

### Option B: Full Docker Deployment (App + Database)

Build and run both the Next.js app and PostgreSQL together:

```bash
docker-compose up --build
```

This starts:
- **PostgreSQL** on port `5432`
- **Next.js app** on port `3000` (waits for database health check before starting)

---

## Full Setup from Scratch (TL;DR)

```bash
# 1. Install dependencies
npm install

# 2. Set up environment
cp .env.example .env

# 3. Start database
npm run docker:up

# 4. Seed data
npm run seed

# 5. Start dev server
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Next.js development server with hot reload |
| `npm run build` | Create optimized production build |
| `npm run start` | Serve the production build |
| `npm run seed` | Seed the database with Tesla vehicle data |
| `npm run lint` | Run ESLint across the codebase |
| `npm run docker:up` | Start PostgreSQL container in the background |
| `npm run docker:down` | Stop and remove the PostgreSQL container |

---

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page - hero section, animated stats, feature pillars, featured cars, sustainability |
| `/cars` | Vehicle listing - search, category filters, sort options, paginated grid |
| `/cars/[slug]` | Vehicle detail - color selector with image swap, variant picker, specs grid, sticky CTA |
| `/cars/[slug]/build` | Build & Price - 3-step wizard (Variant, Color, Summary) with live price breakdown |

---

## API Endpoints

All endpoints return a consistent response envelope:

```json
{
  "success": true,
  "data": [],
  "meta": { "page": 1, "limit": 9, "total": 6, "totalPages": 1 }
}
```

### `GET /api/cars`

List all active cars with filtering and pagination.

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `page` | number | `1` | Page number |
| `limit` | number | `9` | Results per page (max 50) |
| `search` | string | - | Search by car name |
| `category` | enum | - | `sedan`, `suv`, `truck`, `roadster` |
| `sortBy` | enum | `newest` | `price_asc`, `price_desc`, `range`, `speed`, `newest` |

Example: `/api/cars?category=sedan&sortBy=price_asc&page=1`

### `GET /api/cars/featured`

Returns up to 6 featured vehicles (used on the landing page).

### `GET /api/cars/[slug]`

Returns a single car with all variants, colors, and images.

Example: `/api/cars/model-s`

---

## Project Structure

```
Tesla_Revamp/
├── app/                            # Next.js App Router
│   ├── page.tsx                    # Landing page
│   ├── layout.tsx                  # Root layout (fonts, providers, navbar, footer)
│   ├── error.tsx                   # Global error boundary
│   ├── loading.tsx                 # Global loading state
│   ├── globals.css                 # Tailwind base + custom utilities
│   ├── cars/
│   │   ├── page.tsx                # Vehicle listing
│   │   └── [slug]/
│   │       ├── page.tsx            # Vehicle detail
│   │       └── build/page.tsx      # Build & Price wizard
│   └── api/
│       └── cars/
│           ├── route.ts            # GET /api/cars
│           ├── featured/route.ts   # GET /api/cars/featured
│           └── [slug]/route.ts     # GET /api/cars/:slug
├── components/
│   ├── layout/                     # Navbar, Footer
│   ├── landing/                    # HeroSection, StatsSection, FeaturesSection,
│   │                               #   FeaturedCarsSection, SustainabilitySection
│   ├── cars/                       # CarCard, CarGrid, SearchBar, FilterPanel, Pagination
│   ├── car-detail/                 # ColorSelector, VariantSelector, SpecsGrid, BuildCTA
│   └── build/                      # StepProgress, VariantStep, ColorStep, PriceSummary
├── entities/
│   └── index.ts                    # TypeORM entities (Car, Variant, CarColor, CarImage)
├── lib/
│   ├── db.ts                       # TypeORM DataSource singleton with connection pooling
│   ├── repositories/
│   │   └── car.repository.ts       # Repository pattern for car queries
│   └── validators/
│       └── car.validator.ts        # Zod schemas for API validation
├── store/
│   ├── index.ts                    # Redux store configuration + typed hooks
│   ├── StoreProvider.tsx           # Client-side Redux Provider
│   ├── slices/
│   │   ├── filterSlice.ts          # Search, category, sort, pagination state
│   │   └── carConfigSlice.ts       # Build wizard state (variant, color, price)
│   └── api/
│       └── carsApi.ts              # RTK Query API definitions
├── hooks/
│   ├── useCarFilters.ts            # URL-synced filter state + data fetching
│   ├── useColorSelector.ts         # Color selection logic
│   └── useBuildConfig.ts           # Build wizard Redux actions
├── types/
│   └── index.ts                    # Shared TypeScript interfaces and constants
├── seed/
│   └── seed.ts                     # Database seeder (6 Tesla models)
├── docker-compose.yml              # PostgreSQL + App services
├── Dockerfile                      # Multi-stage production build
├── tailwind.config.ts              # Custom theme (colors, animations, shadows)
├── tsconfig.json                   # TypeScript strict config with decorators
└── .env.example                    # Environment variable template
```

---

## Troubleshooting

### Port 5432 already in use

Another PostgreSQL instance is running. Either stop it or change the port mapping in `docker-compose.yml`:

```yaml
ports:
  - '5433:5432'  # Use port 5433 on host
```

Then update `DATABASE_URL` in `.env`:

```env
DATABASE_URL=postgresql://tesla_user:secret@localhost:5433/tesla_db
```

### Seed script fails to connect

Make sure PostgreSQL is running and healthy:

```bash
docker ps   # Should show postgres container as "healthy"
```

If using Docker, wait a few seconds after `npm run docker:up` for the health check to pass.

### Build warnings about TypeORM

The TypeORM webpack warnings during `npm run build` (e.g., "Module not found: react-native-sqlite-storage") are expected and harmless. TypeORM bundles drivers for multiple databases; only the `pg` driver is used.

### Port 3000 already in use

```bash
npx next dev -p 3001   # Use a different port
```
