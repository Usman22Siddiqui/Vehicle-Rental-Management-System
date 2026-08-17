---
tags: [api, backend, admin, manager]
---
# Vehicle Routes

Vehicle CRUD and image upload endpoints at `/api/vehicles`.

## Endpoints

| Method | Path | Auth | Role | Description |
|---|---|---|---|---|
| GET | `/api/vehicles` | No | — | List with search/filter/sort/pagination |
| GET | `/api/vehicles/brands` | No | — | Get unique brand names |
| GET | `/api/vehicles/:id` | No | — | Get vehicle by ID |
| POST | `/api/vehicles` | Yes | Admin, Manager | Create vehicle |
| PUT | `/api/vehicles/:id` | Yes | Admin, Manager (own) | Update vehicle |
| DELETE | `/api/vehicles/:id` | Yes | Admin, Manager (own) | Delete vehicle |
| POST | `/api/vehicles/:id/image` | Yes | Admin, Manager | Upload image |

## Query Parameters (GET /)

`?q=keyword&category=1&brand=Toyota&sort=price_asc&page=1&limit=12`

## Related Entities

- [[Vehicle]]
- [[Category]]
- [[User]]

## Related Modules

- [[Vehicle-CRUD]]
- [[Search-and-Filter]]
- [[File-Upload]]
