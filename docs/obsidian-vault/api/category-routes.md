---
tags: [api, backend, admin]
---
# Category Routes

Category management endpoints at `/api/categories`.

## Endpoints

| Method | Path | Auth | Role | Description |
|---|---|---|---|---|
| GET | `/api/categories` | No | — | List all categories |
| GET | `/api/categories/:id` | No | — | Get category by ID |
| POST | `/api/categories` | Yes | Admin | Create category |
| PUT | `/api/categories/:id` | Yes | Admin | Update category |
| DELETE | `/api/categories/:id` | Yes | Admin | Delete category |

## Related Entities

- [[Category]]
- [[Vehicle]]

## Related Module

- [[Vehicle-CRUD]]
- [[Search-and-Filter]]
