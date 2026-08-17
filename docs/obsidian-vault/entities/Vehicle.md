---
tags: [entity, backend, frontend]
---
# Vehicle

Represents a rental vehicle with specs, pricing, images, and availability.

## Fields

| Field | Type | Constraints |
|---|---|---|
| id | INTEGER | Primary Key, Auto Increment |
| name | STRING | NOT NULL |
| brand | STRING | NOT NULL |
| model | STRING | NOT NULL |
| year | INTEGER | 1900-2030 |
| transmission | ENUM | 'automatic', 'manual' |
| fuelType | ENUM | 'petrol', 'diesel', 'electric', 'hybrid' |
| dailyPrice | DECIMAL(10,2) | NOT NULL, min 0 |
| availabilityStatus | ENUM | 'available', 'unavailable' |
| description | TEXT | Optional |
| imageUrl | STRING | Path to uploaded image |
| categoryId | INTEGER | FK → [[Category]] |
| managerId | INTEGER | FK → [[User]] |

## Relationships

- [[Category]] **1 → N** Vehicle
- [[User]] (manager) **1 → N** Vehicle
- Vehicle **1 → N** [[RentalRequest]]

## Related Modules

- [[Vehicle-CRUD]] — Create, update, delete vehicles
- [[Search-and-Filter]] — Browse, search, filter vehicles
- [[File-Upload]] — Upload vehicle images
- [[Rental-Workflow]] — Vehicles are the subject of rental requests

## Related API

- [[vehicle-routes]] — All vehicle CRUD endpoints

## Related Diagrams

- [[03-erd]]
- [[04-database-schema]]
- [[08-sequence-rental-request]]
