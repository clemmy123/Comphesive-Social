# Ustawi Karibu Yako — Social Welfare Management System Architecture

## Overview

Ustawi Karibu Yako is an enterprise modular Social Welfare Management System supporting a **Web Portal** (React SPA) and future **Mobile App** (React Native). The backend is **Laravel 12 REST API** with **MySQL**, **Sanctum** authentication, and **Spatie Laravel Permission** for RBAC.

## Monorepo Layout

```
Social_Walfare/
├── app/                    # Laravel application
│   ├── Domains/            # Shared domain services
│   ├── Modules/            # Pluggable welfare service modules
│   │   ├── ECD/
│   │   └── DayCare/
│   ├── Models/             # Core Eloquent models
│   └── Http/               # Controllers, Requests, Resources, Middleware
├── database/migrations/
├── routes/api.php
├── docs/
└── frontend/               # React 19 + Vite SPA
```

## Architectural Principles

1. **Modular services** — Each welfare service is isolated under `app/Modules/{Name}/` with its own models, controllers, migrations, and routes.
2. **Core domain** — Shared entities (Users, Regions, Beneficiaries, Cases, Documents) live in `app/Models/` and are referenced by service modules.
3. **Enable/disable modules** — `modules` table + `institution_module` pivot; Super Admin toggles per institution.
4. **API-first** — All clients consume `/api/v1/*`; no server-rendered business logic.
5. **SOLID** — Controllers delegate to Services; validation in Form Requests; authorization in Policies.

## Request Flow

```
Client (React SPA / Mobile)
    → Sanctum token auth
    → Rate limiting (auth routes)
    → Spatie role/permission middleware
    → Controller → Service → Repository → Model
    → API Resource (JSON)
```

## Core Modules

| Module | Responsibility |
|--------|----------------|
| User Management | CRUD users, profile, institution assignment |
| Authentication | Login, logout, token refresh, password reset |
| Role & Permission | Spatie RBAC, role assignment |
| Organization | Institutions, types, contacts |
| Regional Administration | Regions, districts, wards, villages |
| Dashboard & Analytics | KPIs, charts, national/regional views |
| Notifications | Email, SMS, push, in-app |
| Document Management | Upload, versioning, access control |
| Reports | Filtered exports (PDF, Excel, CSV) |
| Audit Logs | Activity log on sensitive operations |
| Settings | System configuration key-value store |

## Service Modules (Phase 1–2)

- **ECD** — Early Childhood Development
- **Day Care** — Day Care Management

Future: Adoption, Safe House, Elderly Home, Mental Health, Family Welfare, Usuluhishi, Gender & Child Protection.

## Authentication

- **Laravel Sanctum** personal access tokens for SPA and mobile.
- Login: `POST /api/v1/auth/login` → returns token + user + roles.
- Protected routes: `auth:sanctum` middleware.
- Token stored in Redux (frontend) with Axios interceptor.

## Authorization Roles

| Role | Scope |
|------|-------|
| super_admin | National — all regions, modules, users |
| regional_admin | Regional data and users |
| district_officer | District beneficiaries, cases, reports |
| social_welfare_officer | Daily operations, clients, assessments |
| case_worker | Case follow-up, visits, documents |
| reception_officer | Client registration, appointments |

## File Storage

- Default: `local` disk under `storage/app/documents`.
- Production-ready: `s3` disk via `FILESYSTEM_DISK` env.
- Polymorphic `documents` table with versioning.

## Security

- Sanctum token authentication
- Spatie RBAC on every mutating endpoint
- API rate limiting on `/api/v1/auth/*`
- Form Request validation (SQL injection prevention via Eloquent)
- XSS: JSON API only; React escapes by default
- CSRF: not required for token-based API
- Activity logging on create/update/delete of sensitive records

## Deployment (Phase 3+)

- Docker Compose: PHP-FPM, Nginx, MySQL, Redis
- Ubuntu Server with Nginx reverse proxy
- CI/CD: GitHub Actions (test, build, deploy)
- Backups: daily MySQL dump + S3 document sync
- Logging: Laravel log channels + optional Sentry
- Monitoring: health endpoint `/up`

## Frontend Architecture

- **React 19** + **Vite** + **TypeScript**
- **Ant Design** for data tables, forms, layout
- **React Router** for `/`, `/login`, `/app/*`
- **Redux Toolkit** for auth state and enabled modules
- **React Query** for server state caching
- **Axios** with base URL proxy to Laravel API

## Module Registration

`App\Providers\ModuleServiceProvider` loads enabled modules from config/database and registers their route files under `/api/v1/{module-slug}/*`.
