# 📘 Project Best Practices

## 1. Project Purpose
City‑Adash is a facilities operations and analytics platform. It provides dashboards and tools for asset/inventory management, energy and utilities monitoring, facility operations, interactive mapping, ticket tracking, work orders, workforce scheduling, and system administration. The project is evolving from a single‑page React app to a TypeScript Next.js frontend connected to an Express backend using a BFF (Backend‑for‑Frontend) architecture.

## 2. Project Structure

Monorepo layout (frontend + backend), while the legacy SPA remains for incremental migration:

- apps/
  - web/ — Next.js 14 (TypeScript) frontend (App Router)
    - src/app — Route segments, layouts, route handlers (BFF API)
    - src/components — Reusable UI and feature components (TSX)
    - src/styles — Tailwind/global styles
    - next.config.ts, tsconfig.json, tailwind.config.ts, postcss.config.js
  - server/ — Express (TypeScript) backend
    - src/index.ts — Express server entry, API routes under /api
    - tsconfig.json
- src/ — Legacy React SPA source (JS/JSX) for reference and phased migration
  - components/ — UI components (JSX)
  - pages/ — Feature pages (each with nested components)
  - styles/ — Tailwind/CSS
  - utils/ — Utilities (e.g., cn.js)
  - App.jsx, Routes.jsx, index.jsx — Legacy SPA bootstrapping
- public/ — Static assets (for legacy). Future: move to apps/web/public
- index.html — Legacy SPA root (to be removed post‑migration)
- package.json — Workspace orchestrator (scripts to run web+server)
- tailwind.config.js, postcss.config.js — Legacy configs (Next.js has its own under apps/web)
- README.md, TODO.md — Docs and backlog

Entry points and configuration:
- Frontend dev entry: apps/web (Next.js dev server on :3000)
- Backend dev entry: apps/server (Express server on :4000)
- Root scripts orchestrate both via npm run dev/build/start.
- Environment: apps/web uses BACKEND_URL to call apps/server via BFF route handlers under /api.

## 3. Test Strategy
Currently no tests are present. Adopt the following:

- Unit tests
  - Frontend: Vitest or Jest + @testing-library/react
  - Backend: Vitest or Jest + supertest for HTTP
  - Location: co-locate as *.test.ts(x) next to source or in __tests__/
  - Mocking: use msw (frontend) for network, jest.fn()/vi.fn() for unit mocks
- Integration tests
  - Backend API: supertest against in‑memory Express app
  - BFF routes: call Next.js route handlers directly (or via Next test helpers)
- E2E tests
  - Playwright (preferred) or Cypress to cover critical flows (navigation, forms, table filters, etc.)
- Coverage
  - Target: 80%+ statements/branches on business logic; UI snapshot tests optional
- Naming conventions
  - *.test.ts for unit/integration, *.e2e.ts for end‑to‑end
- CI hooks
  - Add npm scripts: test, test:watch, test:coverage at root and app level

## 4. Code Style

- Language and typing
  - TypeScript strict mode enabled in both apps (treat any as an escape hatch only)
  - Prefer explicit interfaces/types for props, API payloads, and server responses
  - Narrow types at boundaries with validation (e.g., zod) where appropriate
- React/Next.js
  - Use the App Router: server components by default; add "use client" for interactive components
  - Use next/link for navigation; next/image for images where possible
  - Co-locate components within feature routes when they are not reused elsewhere
- Naming conventions
  - Files: kebab-case for route segments (e.g., analytics-and-reporting-dashboard), PascalCase for reusable components
  - Variables/functions: camelCase; Types/Interfaces/Components: PascalCase; constants: UPPER_SNAKE_CASE
- Styling
  - Tailwind for styling; extract common classes using utilities (e.g., cn) and component patterns
  - Keep class lists tidy; prefer variants/util factories for complex states
- Documentation and comments
  - Keep components small and self‑documenting; add JSDoc for non‑obvious logic and exported utilities
- Error handling
  - Frontend: handle async errors with try/catch; surface user‑friendly messages; use error boundaries as needed
  - BFF: centralize error translation; normalize backend errors into stable shapes
  - Backend: return typed, consistent error payloads with proper HTTP status codes

## 5. Common Patterns

- BFF (Backend‑for‑Frontend)
  - Next.js route handlers under src/app/api/** act as the BFF, proxying/aggregating to Express
  - Keep frontend code calling only BFF endpoints (/api/**), not the backend directly
  - Centralize auth, caching, and cross‑cutting concerns in BFF layer
- Data fetching
  - Server components: call BFF via fetch() in async functions; prefer streaming/SSR when beneficial
  - Client components: call BFF routes for client‑side interactions; debounce rapid requests
- UI composition
  - Build reusable headless components and apply Tailwind classes via wrappers
  - Use cn utility (clsx + tailwind-merge if added) to manage dynamic classNames
- State management
  - Prefer React state and server data; consider useOptimistic/useTransition for UX
  - Introduce lightweight state managers (e.g., Zustand) only if needed
- API contracts
  - Define TypeScript types for requests/responses shared between BFF and frontend
  - Validate incoming query/body in BFF and backend to ensure safety

## 6. Do's and Don'ts

- Do’s
  - ✅ Keep components small, typed, and focused; mark interactive ones with "use client"
  - ✅ Fetch through BFF; don’t leak backend details to the UI
  - ✅ Validate inputs at BFF and backend; return consistent error shapes
  - ✅ Use env variables for service URLs (BACKEND_URL); never hardcode
  - ✅ Co-locate feature components with their page when not shared
  - ✅ Write unit tests for utilities and critical logic; e2e for critical flows
  - ✅ Run typecheck in CI; fail on TS errors

- Don’ts
  - ❌ Don’t import server-only modules into client components
  - ❌ Don’t fetch directly from the Express backend in the browser
  - ❌ Don’t expand legacy SPA; migrate features to Next.js instead
  - ❌ Don’t disable TypeScript rules broadly—fix types or add minimal annotations
  - ❌ Don’t couple components tightly to data sources; pass typed props

## 7. Tools & Dependencies

- Frontend (apps/web)
  - Next.js 14, React 18, TypeScript
  - TailwindCSS, PostCSS, clsx
  - Scripts: dev (next dev), build, start, typecheck
- Backend (apps/server)
  - Express, cors, TypeScript, tsx (dev), tsc (build)
  - Scripts: dev (tsx watch), build, start, typecheck
- Root orchestration
  - concurrently to run web and server together
  - Scripts: dev, build, start, typecheck
- Setup
  - Install: npm install (at repo root)
  - Dev: npm run dev (Next.js on :3000, Express on :4000)
  - Env: apps/web/.env.local → BACKEND_URL=http://localhost:4000

## 8. Other Notes

- Migration from Legacy SPA
  - Move public assets to apps/web/public; remove root index.html after migration
  - Convert .jsx → .tsx incrementally; add "use client" for interactive components
  - Map legacy routes to app router segments (e.g., src/pages/analytics... → src/app/analytics.../page.tsx)
  - Port utilities (e.g., src/utils/cn.js → apps/web/src/utils/cn.ts) and align naming
- Performance and accessibility
  - Prefer server rendering where possible; cache and stream data when viable
  - Use semantic HTML, ARIA where needed, and keyboard‑friendly interactions
- Linting/formatting
  - Enable ESLint (next/core-web-vitals) and Prettier; keep rule exceptions minimal
- Security
  - Treat BFF as the boundary for auth and sensitive logic; avoid exposing secrets to client
