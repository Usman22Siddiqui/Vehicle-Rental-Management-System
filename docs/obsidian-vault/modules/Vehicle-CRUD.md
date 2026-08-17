---
tags: [backend, frontend, admin, manager]
---
# Vehicle CRUD

Full Create, Read, Update, Delete operations for vehicles with ownership enforcement.

## Business Rules

- **Admin**: Can CRUD any vehicle
- **Manager**: Can only CRUD their own vehicles (managerId === req.user.id)
- **Public**: Can read/browse all vehicles

## Related Entities

- [[Vehicle]]
- [[Category]]
- [[User]] (manager)

## Related API

- [[vehicle-routes]]

## Diagrams

- [[09-crud-lifecycle]]
- [[04-database-schema]]
