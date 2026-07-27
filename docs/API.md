# Ustawi Karibu Yako — API Reference (v1)

Base URL: `/api/v1`  
Auth: `Authorization: Bearer {token}` (Sanctum)

## Response Format

```json
{
  "data": {},
  "message": "Success",
  "meta": { "current_page": 1, "last_page": 5, "per_page": 15, "total": 72 }
}
```

Errors: `{ "message": "...", "errors": { "field": ["..."] } }` with HTTP 4xx/5xx.

---

## Authentication

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/login` | No | `{ email, password }` → token + user |
| POST | `/auth/logout` | Yes | Revoke current token |
| GET | `/auth/me` | Yes | Current user + roles + permissions |

---

## Core

### Regions
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/regions` | List regions |
| GET | `/regions/{id}` | Show region with districts |
| POST | `/regions` | Create (super_admin) |
| PUT | `/regions/{id}` | Update |
| DELETE | `/regions/{id}` | Soft delete |

### Districts, Wards, Villages
`GET/POST/PUT/DELETE` under `/districts`, `/wards`, `/villages` with `?region_id=` filter.

### Institutions
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/institutions` | Paginated list |
| POST | `/institutions` | Create |
| GET | `/institutions/{id}/modules` | Enabled modules |

### Beneficiaries
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/beneficiaries` | Filter: region, district, gender, search |
| POST | `/beneficiaries` | Register beneficiary + guardians |
| GET | `/beneficiaries/{id}` | Detail with cases, documents |
| PUT | `/beneficiaries/{id}` | Update |
| DELETE | `/beneficiaries/{id}` | Soft delete |

### Cases
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/cases` | Filter: status, module, institution |
| POST | `/cases` | Open case |
| GET | `/cases/{id}` | Detail + timeline |
| PUT | `/cases/{id}` | Update status, assign officer |
| POST | `/cases/{id}/events` | Add timeline event |

### Documents
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/documents` | Multipart upload |
| GET | `/documents/{id}` | Metadata |
| GET | `/documents/{id}/download` | File download |
| DELETE | `/documents/{id}` | Soft delete |

### Modules
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/modules` | All modules + enabled status |
| PUT | `/institutions/{id}/modules` | Enable/disable modules |

### Dashboard
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/dashboard/stats` | KPIs: beneficiaries, cases, module counts |

---

## ECD Module (`/ecd`)

### Children
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/ecd/children` | List with filters |
| POST | `/ecd/children` | Register child |
| GET | `/ecd/children/{id}` | Detail |
| PUT | `/ecd/children/{id}` | Update |
| DELETE | `/ecd/children/{id}` | Withdraw |

### Parents
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/ecd/parents` | List parents |
| POST | `/ecd/parents` | Register parent |
| POST | `/ecd/children/{id}/parents` | Link parent to child |

### Growth Monitoring
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/ecd/growth` | List records `?child_id=` |
| POST | `/ecd/growth` | Record weight/height/MUAC |
| GET | `/ecd/growth/{id}` | Show record |

### Attendance
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/ecd/attendance` | `?child_id=&date_from=&date_to=` |
| POST | `/ecd/attendance` | Mark attendance (bulk supported) |

### Health Records
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/ecd/health` | List health records |
| POST | `/ecd/health` | Create record |
| PUT | `/ecd/health/{id}` | Update |

### Staff
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/ecd/staff` | Center staff list |
| POST | `/ecd/staff` | Add staff |
| PUT | `/ecd/staff/{id}` | Update assignment |

### Reports
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/ecd/reports/summary` | Enrollment, attendance %, growth alerts |
| GET | `/ecd/reports/export` | CSV export `?type=attendance|enrollment` |

---

## Day Care Module (`/daycare`)

### Admissions
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/daycare/admissions` | List admissions |
| POST | `/daycare/admissions` | Admit child |
| GET | `/daycare/admissions/{id}` | Detail |
| PUT | `/daycare/admissions/{id}` | Update status |

### Attendance
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/daycare/attendance` | Filter by date, admission |
| POST | `/daycare/attendance` | Check-in/out |

### Daily Activities
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/daycare/activities` | List activities |
| POST | `/daycare/activities` | Log activity |

### Meal Records
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/daycare/meals` | List meals |
| POST | `/daycare/meals` | Record meal |

### Payments
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/daycare/payments` | List payments |
| POST | `/daycare/payments` | Record payment |
| GET | `/daycare/payments/{id}/receipt` | Receipt data |

### Parent Communication
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/daycare/messages` | List messages `?admission_id=` |
| POST | `/daycare/messages` | Send message to parent |

---

## Rate Limits

- Auth routes: 10 requests/minute per IP
- General API: 60 requests/minute per user

## OpenAPI

Swagger UI at `/api/documentation` (l5-swagger) — configured in Phase 3.
