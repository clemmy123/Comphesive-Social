# Ustawi Karibu Yako — Development Roadmap

## Phase 0 — Architecture (Complete)

- [x] ARCHITECTURE.md
- [x] DATABASE.md
- [x] API.md
- [x] ROADMAP.md

## Phase 1 — Landing + Shared UI

- [x] React SPA scaffold (`frontend/`)
- [x] Ustawi Karibu Yako landing page (gradient hero, brand-first)
- [x] Login UI (English / Kiswahili)
- [x] AppShell, Sidebar, shared component kit
- [x] Module gallery (ECD + Day Care active; others coming soon)

## Phase 2 — ECD + Day Care (Full Stack)

- [x] Sanctum + Spatie Permission
- [x] Core migrations (geo, institutions, beneficiaries, cases, modules)
- [x] ECD migrations, API, seeders
- [x] Day Care migrations, API, seeders
- [x] React ECD screens
- [x] React Day Care screens

## Phase 3 — Remaining Service Modules

- [ ] Children Adoption
- [ ] Safe House Management
- [ ] Elderly Home Management
- [ ] Mental Health Clinic
- [ ] Family Welfare
- [ ] Usuluhishi (Family Mediation)
- [ ] Gender & Child Protection

## Phase 4 — Platform Features

- [ ] Full notification system (SMS, email, push)
- [ ] Report exports (PDF, Excel, CSV)
- [ ] National dashboard with maps
- [ ] Swagger/OpenAPI documentation
- [ ] Audit log viewer UI

## Phase 5 — Mobile & Deployment

- [ ] React Native app (offline, GPS, camera, signature)
- [ ] Docker Compose setup
- [ ] CI/CD pipeline
- [ ] Production monitoring and backups

## Local Development

```bash
php artisan serve
# Open http://127.0.0.1:8000

# After UI changes:
cd frontend && npm run build
```

## Default Login (Seeded)

- Email: `admin@ustawi.go.tz`
- Password: `password`
- Role: super_admin
