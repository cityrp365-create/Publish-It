# PiedChic E-commerce Website

## Overview

PiedChic is a modern, mobile-first e-commerce website selling women's Birkenstock-style sabots in Morocco. The site features a chic, minimalist, feminine design with a warm beige/nude color palette. Orders are processed exclusively through WhatsApp rather than online payments. The site supports three languages: French, English, and Arabic.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with custom beige/nude color palette
- **UI Components**: shadcn/ui component library (Radix UI primitives)
- **Animations**: Framer Motion for page transitions and scroll effects
- **Fonts**: Playfair Display (serif headings) and DM Sans (body text)

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript (ESM modules)
- **Build Tool**: Vite for frontend, esbuild for server bundling
- **API Pattern**: RESTful endpoints defined in `shared/routes.ts` with Zod validation

### Data Storage
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM with drizzle-zod for schema validation
- **Schema Location**: `shared/schema.ts` contains products and reviews tables
- **Migrations**: Drizzle Kit with `db:push` command

### Key Design Decisions

**Monorepo Structure**: Client code lives in `client/`, server in `server/`, and shared types/schemas in `shared/`. This enables type-safe API contracts between frontend and backend.

**WhatsApp-Only Orders**: No payment processing integration. Product pages include "Order via WhatsApp" buttons that open WhatsApp with pre-filled order details.

**Internationalization**: Custom i18n solution in `client/src/lib/i18n.tsx` supporting French, English, and Arabic with RTL support for Arabic.

**Prices in Moroccan Dirham**: All product prices stored as integers in DH (Moroccan Dirham).

## External Dependencies

### Database
- PostgreSQL via `DATABASE_URL` environment variable
- Connection pooling with `pg` package

### Third-Party Services
- **WhatsApp Business**: Orders sent to +212 619 112 272
- **Instagram**: @piedchic.ma for social presence

### Key NPM Packages
- `drizzle-orm` / `drizzle-kit`: Database ORM and migrations
- `@tanstack/react-query`: Async state management
- `framer-motion`: Animation library
- `wouter`: Client-side routing
- `zod`: Runtime type validation
- `express-session` / `connect-pg-simple`: Session management (available but not currently used for auth)