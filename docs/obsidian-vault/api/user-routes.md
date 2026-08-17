---
tags: [api, backend, admin]
---
# User Routes

Admin-only user management endpoints at `/api/users`.

## Endpoints

| Method | Path | Auth | Role | Description |
|---|---|---|---|---|
| GET | `/api/users` | Yes | Admin | List all users |
| GET | `/api/users/:id` | Yes | Admin | Get user by ID |
| POST | `/api/users` | Yes | Admin | Create user (any role) |
| PUT | `/api/users/:id` | Yes | Admin | Update user |
| DELETE | `/api/users/:id` | Yes | Admin | Delete user |

## Related Entities

- [[User]]

## Related Module

- [[Authentication]]
- [[Dashboards]]
