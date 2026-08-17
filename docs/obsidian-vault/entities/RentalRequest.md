---
tags: [entity, backend, workflow]
---
# RentalRequest

Tracks rental bookings from submission through approval/rejection.

## Fields

| Field | Type | Constraints |
|---|---|---|
| id | INTEGER | Primary Key, Auto Increment |
| startDate | DATEONLY | NOT NULL, must be future |
| endDate | DATEONLY | NOT NULL, must be after startDate |
| status | ENUM | 'pending', 'approved', 'rejected' (default: pending) |
| reviewedAt | DATETIME | Nullable, set on approve/reject |
| customerId | INTEGER | FK → [[User]] (customer) |
| vehicleId | INTEGER | FK → [[Vehicle]] |
| reviewedBy | INTEGER | FK → [[User]] (admin), nullable |

## State Machine

```
pending → approved (admin only)
pending → rejected (admin only)
approved → (terminal)
rejected → (terminal)
```

## Relationships

- [[User]] (customer) **1 → N** RentalRequest
- [[Vehicle]] **1 → N** RentalRequest
- [[User]] (admin reviewer) **1 → N** RentalRequest

## Related Modules

- [[Rental-Workflow]] — Core business logic
- [[Dashboards]] — Request counts and stats

## Related API

- [[request-routes]] — Submit, list, approve, reject

## Related Diagrams

- [[06-activity-rental-lifecycle]]
- [[08-sequence-rental-request]]
