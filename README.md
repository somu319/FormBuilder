# FormBuilder Monorepo

Production-minded starter scaffold for a dynamic form builder platform.

## Stack

- **Frontend:** Next.js 14, React 18, TypeScript, TailwindCSS
- **Backend:** NestJS 10, TypeScript, REST API, Swagger, Socket.io
- **Databases:** PostgreSQL + MongoDB (local services scaffolded via Docker Compose)
- **Auth:** JWT email/password starter + OAuth-ready placeholders
- **Analytics:** Chart.js scaffold in the dashboard
- **Deployment:** Dockerfiles, docker-compose, Kubernetes manifests
- **Monorepo:** npm workspaces with shared packages

## Structure

```text
apps/
  api/         NestJS API starter
  web/         Next.js app router frontend
packages/
  shared-types/ shared DTO/domain types
  form-engine/  conditional visibility engine starter
infra/k8s/      Kubernetes manifests scaffold
```

## API starter endpoints

- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/oauth/:provider`
- `POST /api/auth/oauth/callback`
- `GET /api/forms`
- `GET /api/forms/:id`
- `POST /api/forms`
- `PUT /api/forms/:id`
- `POST /api/forms/submit`
- `GET /api/forms/:id/responses`
- `GET /api/analytics/forms/:id`
- Swagger docs: `GET /api/docs`

## Quick start

```bash
cp .env.example .env
npm install
npm run dev
```

Web: `http://localhost:3000`
API: `http://localhost:3001/api`
Swagger: `http://localhost:3001/api/docs`

## Docker Compose

```bash
docker compose up --build
```

Starts:
- web on 3000
- api on 3001
- postgres on 5432
- mongo on 27017

## Notes on persistence

This starter is intentionally pragmatic:
- auth users are currently stored in-memory
- forms/responses are currently stored in-memory
- PostgreSQL and MongoDB are scaffolded/configured but not fully wired to ORM/ODM layers yet

Recommended next steps:
1. Add Prisma or TypeORM for PostgreSQL-backed user/org data
2. Add Mongoose or native Mongo repositories for form schemas/responses
3. Replace placeholder builder canvas with dnd-kit
4. Protect form authoring endpoints with guards
5. Add refresh tokens, password reset, email verification, and OAuth strategies

## Tests

```bash
npm test
```

Includes starter tests for health and forms service, plus a package-level form engine spec.

## Kubernetes

Apply the manifests in `infra/k8s/` after building/publishing images and creating secrets:

```bash
kubectl apply -f infra/k8s/namespace.yaml
kubectl apply -f infra/k8s/secrets.example.yaml
kubectl apply -f infra/k8s/data-services.yaml
kubectl apply -f infra/k8s/api-deployment.yaml
kubectl apply -f infra/k8s/web-deployment.yaml
```

## Assumptions

- npm workspaces are acceptable for the monorepo
- "production-minded scaffold" means coherent starter architecture, not fully finished persistence/auth flows
- local infrastructure should be runnable with docker compose even before DB integration is finished
