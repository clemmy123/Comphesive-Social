# Ustawi Karibu Yako — Database Schema

## Conventions

- **Primary keys**: UUID (`char(36)`) for public-facing entities; auto-increment for pivot/internal tables where appropriate.
- **Soft deletes**: `deleted_at` on beneficiaries, cases, children, admissions, staff.
- **Timestamps**: `created_at`, `updated_at` on all tables.
- **Indexes**: Foreign keys, `status`, `region_id`, `district_id`, `date` columns on high-query tables.
- **Audit**: `activity_logs` table for sensitive writes.

## Core Tables

### users
| Column | Type | Notes |
|--------|------|-------|
| id | uuid PK | |
| name | string | |
| email | string unique | |
| password | string | |
| phone | string nullable | |
| institution_id | uuid FK nullable | |
| region_id | uuid FK nullable | |
| district_id | uuid FK nullable | |
| is_active | boolean | default true |
| deleted_at | timestamp nullable | |

### regions → districts → wards → villages
Hierarchical geo admin. Each level has `id` (uuid), `name`, `code`, `is_active`.

### institutions
| Column | Type |
|--------|------|
| id | uuid PK |
| name | string |
| type | enum: ecd_center, daycare, safe_house, clinic, office |
| region_id, district_id, ward_id | uuid FK |
| address, phone, email | string |
| is_active | boolean |

### modules
| Column | Type |
|--------|------|
| id | uuid PK |
| slug | string unique | e.g. `ecd`, `daycare` |
| name | string |
| description | text nullable |
| is_active | boolean global flag |

### institution_module
Pivot: `institution_id`, `module_id`, `enabled_at`.

### beneficiaries
| Column | Type |
|--------|------|
| id | uuid PK |
| beneficiary_id | string unique | Human-readable ID e.g. BEN-2026-00001 |
| full_name | string |
| nida_number | string nullable |
| birth_certificate | string nullable |
| date_of_birth | date |
| gender | enum: male, female, other |
| phone | string nullable |
| region_id, district_id, ward_id, village_id | uuid FK |
| address | text nullable |
| photo_path | string nullable |
| disability | string nullable |
| deleted_at | timestamp |

### beneficiary_guardians
| Column | Type |
|--------|------|
| id | uuid PK |
| beneficiary_id | uuid FK |
| full_name, relationship, phone, nida_number, address | |

### cases
| Column | Type |
|--------|------|
| id | uuid PK |
| case_number | string unique |
| beneficiary_id | uuid FK |
| module_slug | string | ecd, daycare, etc. |
| institution_id | uuid FK |
| status | enum: open, pending, active, closed |
| priority | enum: low, medium, high, urgent |
| opened_at, closed_at | datetime |
| summary | text nullable |

### case_assignments, case_events
Assignment of users to cases; timeline events (visit, referral, note, status_change).

### documents
Polymorphic: `documentable_type`, `documentable_id`, `name`, `path`, `mime_type`, `size`, `uploaded_by`.

### document_versions
`document_id`, `version`, `path`, `uploaded_by`.

### notifications, activity_logs, settings
Standard Laravel patterns.

## ECD Tables

### ecd_centers
Linked to `institutions` or standalone with `institution_id`.

### ecd_children
| Column | Type |
|--------|------|
| id | uuid PK |
| beneficiary_id | uuid FK nullable |
| ecd_center_id | uuid FK |
| registration_number | string |
| full_name, date_of_birth, gender | |
| admission_date | date |
| status | enum: active, graduated, withdrawn |

### ecd_parents
Parent/guardian records linked via `ecd_child_parent` pivot.

### ecd_growth_records
`ecd_child_id`, `recorded_at`, `weight_kg`, `height_cm`, `muac_cm`, `notes`.

### ecd_attendance
`ecd_child_id`, `date`, `status` (present, absent, late), `recorded_by`.

### ecd_health_records
`ecd_child_id`, `record_date`, `condition`, `treatment`, `referral`, `notes`.

### ecd_staff, ecd_staff_assignments
Staff linked to centers with role and dates.

## Day Care Tables

### daycare_centers
Similar to ecd_centers.

### daycare_admissions
`daycare_center_id`, `beneficiary_id`, child details, admission_date, status.

### daycare_attendance
`admission_id`, `date`, `check_in`, `check_out`, `status`.

### daycare_activities
`admission_id` or center-level, `activity_date`, `title`, `description`, `staff_id`.

### daycare_meals
`admission_id`, `meal_date`, `meal_type` (breakfast, lunch, snack), `menu`, `consumed`.

### daycare_payments
`admission_id`, `amount`, `payment_date`, `method`, `receipt_number`, `status`.

### daycare_messages
`admission_id`, `sender_id`, `recipient_type`, `message`, `read_at`.

## ERD (Core + Phase 2)

```
regions 1──* districts 1──* wards 1──* villages
institutions *──1 regions, districts
beneficiaries *──1 regions, districts, wards, villages
beneficiaries 1──* beneficiary_guardians
beneficiaries 1──* cases
cases 1──* case_assignments, case_events
ecd_children *──1 ecd_centers, beneficiaries
ecd_children *──* ecd_parents (ecd_child_parent)
ecd_children 1──* ecd_growth_records, ecd_attendance, ecd_health_records
daycare_admissions *──1 daycare_centers, beneficiaries
daycare_admissions 1──* daycare_attendance, daycare_payments, daycare_messages
```

## Spatie Permission Tables

Standard: `roles`, `permissions`, `model_has_roles`, `model_has_permissions`, `role_has_permissions`.
