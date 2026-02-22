# Replit Agent Configuration

## Overview

This is a premium portfolio website for **Shopnil (Md. Sadikul Islam)** — a creative professional showcasing video editing, motion design, branding, app design/development, storytelling, and music services. The site features a public-facing portfolio homepage with multiple sections (Hero, About, Expertise, Projects, Testimonials, Contact) and a protected admin panel for content management. The design uses a luxurious charcoal/white theme with teal and gold accents, smooth animations, and responsive layout.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Full-Stack Structure
- **Monorepo layout** with three main directories:
  - `client/` — React frontend (SPA)
  - `server/` — Express.js backend (API + static serving)
  - `shared/` — Shared types, schemas, and route definitions used by both client and server

### Frontend (`client/`)
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side router) — two routes: `/` (Home) and `/admin` (Admin panel)
- **Styling**: Tailwind CSS with CSS variables for theming (light/dark mode support), shadcn/ui component library (New York style)
- **Fonts**: 'Outfit' for headings, 'DM Sans' for body text (loaded via Google Fonts)
- **State Management**: TanStack React Query for server state; React Hook Form with Zod resolvers for forms
- **Animations**: Framer Motion for scroll-triggered animations, parallax effects, and page transitions
- **UI Components**: Full shadcn/ui component library installed in `client/src/components/ui/`
- **Build**: Vite with React plugin, outputs to `dist/public`
- **Path aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`, `@assets/` maps to `attached_assets/`

### Backend (`server/`)
- **Framework**: Express.js running on Node.js with TypeScript (executed via `tsx`)
- **API Design**: RESTful API with routes defined in `shared/routes.ts` using Zod schemas for input validation. All API endpoints are under `/api/`
- **Key endpoints**:
  - `GET/POST/PATCH/DELETE /api/projects` — CRUD for portfolio projects
  - `GET/POST/DELETE /api/testimonials` — CRUD for testimonials
  - `POST /api/contact` and `GET /api/contact` — Contact form submissions
  - `/api/auth/*` — Authentication endpoints
- **Authentication**: Replit OpenID Connect (OIDC) auth via Passport.js with session-based authentication stored in PostgreSQL. Auth code lives in `server/replit_integrations/auth/`. Protected routes use `isAuthenticated` middleware.
- **Sessions**: `express-session` with `connect-pg-simple` for PostgreSQL session storage
- **Static serving**: In production, serves built frontend from `dist/public`; in development, uses Vite dev server middleware with HMR

### Database
- **Database**: PostgreSQL (required — `DATABASE_URL` environment variable must be set)
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema** (defined in `shared/schema.ts` and `shared/models/auth.ts`):
  - `projects` — Portfolio projects with title, description, category, image/video URLs, link, and order
  - `testimonials` — Client testimonials with name, role, content, avatar
  - `contact_messages` — Contact form submissions with name, email, message, timestamp
  - `users` — User accounts (for Replit Auth integration)
  - `sessions` — Session storage table (required for auth)
- **Migrations**: Managed via `drizzle-kit push` (`npm run db:push`)

### Build System
- **Development**: `npm run dev` — runs `tsx server/index.ts` which starts Express + Vite dev server
- **Production build**: `npm run build` — runs custom `script/build.ts` which builds the Vite frontend and bundles the server with esbuild
- **Production start**: `npm run start` — runs `node dist/index.cjs`

### Shared Code (`shared/`)
- `schema.ts` — Drizzle table definitions and Zod insert schemas for all entities
- `routes.ts` — API route definitions with paths, methods, Zod input/output schemas (acts as a typed API contract)
- `models/auth.ts` — Auth-related table definitions (users, sessions)

### Key Design Patterns
- **Type-safe API contract**: Route definitions in `shared/routes.ts` are consumed by both frontend data hooks and backend route handlers, ensuring type safety across the stack
- **Storage pattern**: `server/storage.ts` defines an `IStorage` interface with a `DatabaseStorage` implementation, allowing potential swapping of storage backends
- **Component composition**: Reusable components like `SectionHeading`, `ProjectCard`, `Navigation`, and `Footer` compose the pages

## External Dependencies

### Required Services
- **PostgreSQL Database**: Required. Connection via `DATABASE_URL` environment variable. Used for all data storage including sessions.
- **Replit Auth (OpenID Connect)**: Authentication via Replit's OIDC provider. Requires `ISSUER_URL`, `REPL_ID`, and `SESSION_SECRET` environment variables.

### Key NPM Packages
- **Frontend**: React, Wouter, TanStack React Query, Framer Motion, React Hook Form, Zod, shadcn/ui (Radix UI primitives), Tailwind CSS, Embla Carousel
- **Backend**: Express.js, Passport.js, openid-client, express-session, connect-pg-simple, Drizzle ORM, pg (node-postgres)
- **Shared**: Zod, drizzle-zod

### Environment Variables Required
- `DATABASE_URL` — PostgreSQL connection string
- `SESSION_SECRET` — Secret for signing session cookies
- `REPL_ID` — Replit environment identifier (for OIDC auth)
- `ISSUER_URL` — OIDC issuer URL (defaults to `https://replit.com/oidc`)