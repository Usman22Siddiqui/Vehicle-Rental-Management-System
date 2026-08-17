---
tags: [entity, backend, auth, admin, manager, customer]
---
# User

Represents all platform users — administrators, vehicle managers, and customers.

## Fields

| Field | Type | Constraints |
|---|---|---|
| id | INTEGER | Primary Key, Auto Increment |
| name | STRING | NOT NULL, 2-100 chars |
| email | STRING | NOT NULL, UNIQUE, email format |
| passwordHash | STRING | NOT NULL, bcrypt hashed |
| role | ENUM | 'admin', 'manager', 'customer' |
| createdAt | DATETIME | Auto-generated |
| updatedAt | DATETIME | Auto-generated |

## Relationships

- User (manager) **1 → N** [[Vehicle]] — managers own vehicles
- User (customer) **1 → N** [[RentalRequest]] — customers submit requests
- User (admin) **1 → N** [[RentalRequest]] — admins review requests (via `reviewedBy`)

## Related Modules

- [[Authentication]] — Login, registration, JWT
- [[Dashboards]] — Role-specific stats
- [[Vehicle-CRUD]] — Managers create/edit vehicles
- [[Rental-Workflow]] — Customers submit, admins approve/reject

## Related API

- [[auth-routes]] — Register, login
- [[user-routes]] — Admin CRUD on users

## Related Diagrams

- [[03-erd]]
- [[05-use-case]]
- [[07-sequence-login]]
