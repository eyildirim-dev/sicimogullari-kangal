# Threat Model

## Project Overview

This repository is a pnpm TypeScript monorepo with two production artifacts: a static React/Vite website in `artifacts/kangal-website` and an Express 5 API in `artifacts/api-server`. Shared libraries provide the OpenAPI contract, generated client code, Zod schemas, and PostgreSQL/Drizzle database access. The current production application is largely brochureware: the website serves static marketing content and the API exposes only a health-check endpoint.

For production scoping, treat `artifacts/mockup-sandbox` as a development/design-only preview service unless future deployment metadata or routing makes it reachable in production. Assume `NODE_ENV=production` in deployed services and TLS is handled by the platform.

## Assets

- **Application availability** — the website and `/api/healthz` endpoint must remain reachable because they back the public deployment and health monitoring.
- **Future API trust boundary** — even though the current API is minimal, the Express service and generated API client are the obvious place where future authenticated or state-changing features will be added. Any later bug here would immediately become internet-reachable.
- **Database credentials and data** — `lib/db` consumes `DATABASE_URL` and will have direct database reach when used. Exposure or unsafe query construction here would risk full data compromise once application tables exist.
- **HTTP metadata and session material** — if authentication is introduced later, request headers, cookies, and tokens will transit the API server and logger. These must not leak through logs or error handling.
- **Attached media and site content** — the public website serves images and static content that should not become a vector for script injection or arbitrary file disclosure.

## Trust Boundaries

- **Browser to website/app boundary** — all client-side input is untrusted, even on a mostly static site. If interactive forms or dynamic rendering are added later, they must assume attacker-controlled input.
- **Browser to API boundary** — requests crossing into `artifacts/api-server` are untrusted and must be validated, authenticated where needed, and authorized server-side.
- **API to database boundary** — `lib/db` holds the database connection. Any future route that reaches this layer must use parameterized ORM/query primitives and strict access control.
- **Production vs dev-only boundary** — `artifacts/mockup-sandbox`, local preview tooling, and workspace-only helpers are not production scope unless deployment or routing changes prove otherwise.
- **Build/runtime configuration boundary** — environment variables such as `PORT`, `BASE_PATH`, `NODE_ENV`, and `DATABASE_URL` are trusted operational inputs and must not be attacker-controlled through request data.

## Scan Anchors

- **Production entry points**: `artifacts/kangal-website/src/main.tsx`, `artifacts/kangal-website/src/App.tsx`, `artifacts/api-server/src/index.ts`, `artifacts/api-server/src/app.ts`
- **Current API surface**: `artifacts/api-server/src/routes/index.ts`, `artifacts/api-server/src/routes/health.ts`, `lib/api-spec/openapi.yaml`
- **Highest-risk shared areas for future scans**: `lib/db/src/index.ts`, `lib/api-client-react/src/custom-fetch.ts`, `artifacts/api-server/src/lib/logger.ts`
- **Public vs authenticated/admin surfaces**: current production app has only public surfaces; no authenticated or admin routes are present today
- **Usually dev-only / skip unless production reachability is demonstrated**: `artifacts/mockup-sandbox`, `scripts/`, generated build output under `dist/`

## Threat Categories

### Spoofing

The current production app does not yet expose authenticated user flows, but the API server and generated client already establish the future auth boundary. If authentication is added, protected API endpoints must require validated server-side credentials and must not rely on frontend-only checks. Any future bearer-token or cookie-based session handling must use unpredictable tokens, reasonable expiration, and strict verification on every protected request.

### Tampering

The main tampering risk is future server-side acceptance of untrusted request data. All new API routes must validate params, query strings, and request bodies against explicit schemas before they influence business logic, database queries, or filesystem paths. Client-side state or hidden form values must never be trusted for authorization or business decisions.

### Information Disclosure

The most relevant disclosure risks are accidental exposure of secrets, cookies, tokens, or stack traces once the API grows. Logs must continue redacting authorization and cookie material, and future handlers must avoid returning raw exception details or database errors to clients. If the site later renders user-supplied content, it must keep untrusted HTML out of DOM sinks unless it is strictly sanitized.

### Denial of Service

The current API is lightweight, but future public endpoints could still be abused if they accept large bodies or trigger expensive work. New internet-facing routes should apply reasonable body-size limits, validation, and timeouts for external calls, and consider rate limiting once non-trivial endpoints are added.

### Elevation of Privilege

There is no current admin or authenticated surface, so privilege escalation is mostly a forward-looking risk concentrated in the API and database layers. When new routes are introduced, authorization must be enforced server-side on every sensitive action, and all database access must use safe ORM/parameterized operations rather than string-built queries. Paths that are explicitly dev-only, such as the mockup sandbox preview loader, should not be treated as production vulnerabilities unless routing or deployment changes make them reachable in production.
