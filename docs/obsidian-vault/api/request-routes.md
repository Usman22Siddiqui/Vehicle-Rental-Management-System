---
tags: [api, backend, customer, admin]
---
# Request Routes

Rental request endpoints at `/api/requests`.

## Endpoints

| Method | Path | Auth | Role | Description |
|---|---|---|---|---|
| POST | `/api/requests` | Yes | Customer | Submit rental request |
| GET | `/api/requests` | Yes | Any (scoped) | List requests (role-scoped) |
| PATCH | `/api/requests/:id/approve` | Yes | Admin | Approve pending request |
| PATCH | `/api/requests/:id/reject` | Yes | Admin | Reject pending request |

## Role Scoping (GET /)

- **Admin**: sees all requests
- **Manager**: sees requests for vehicles they manage
- **Customer**: sees their own requests only

## Related Entities

- [[RentalRequest]]
- [[Vehicle]]
- [[User]]

## Related Module

- [[Rental-Workflow]]
