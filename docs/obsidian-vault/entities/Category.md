---
tags: [entity, backend]
---
# Category

Vehicle categories for organization and filtering.

## Fields

| Field | Type | Constraints |
|---|---|---|
| id | INTEGER | Primary Key, Auto Increment |
| name | STRING | NOT NULL, UNIQUE |

## Relationships

- Category **1 → N** [[Vehicle]]

## Seeded Categories

SUV, Sedan, Hatchback, Luxury, Sports, Electric

## Related Modules

- [[Vehicle-CRUD]] — Vehicles belong to categories
- [[Search-and-Filter]] — Category filter dropdown

## Related API

- [[category-routes]] — CRUD + public GET

## Related Diagrams

- [[03-erd]]
