---
tags: [backend, frontend]
---
# Search and Filter

Advanced vehicle discovery with keyword search, filtering, sorting, and pagination.

## Query Parameters

| Param | Description |
|---|---|
| `q` | Keyword search (name, brand, model, description) |
| `category` | Filter by categoryId |
| `brand` | Filter by brand name |
| `sort` | `price_asc`, `price_desc`, `newest`, `oldest` |
| `page` | Page number (default: 1) |
| `limit` | Items per page (default: 12) |

## Implementation

- Sequelize `Op.like` for keyword matching
- `findAndCountAll` for pagination metadata
- Frontend debounces search input (400ms) via `useDebounce` hook

## Related Entities

- [[Vehicle]]
- [[Category]]

## Related API

- [[vehicle-routes]] — `GET /api/vehicles`

## Frontend

- VehicleList page with search bar, category dropdown, brand input, sort select
- Pagination component
