---
tags: [backend, workflow, customer, admin]
---
# Rental Workflow

Implements the pending → approved/rejected state machine for rental requests.

## Flow

1. Customer selects vehicle and dates
2. Client validates: startDate < endDate, both in future
3. Server validates dates and checks overlaps against pending+approved requests
4. If clear, creates request with status='pending'
5. Admin reviews and approves/rejects
6. On approval: re-checks overlaps (race condition guard), sets reviewedBy + reviewedAt
7. Terminal states: approved or rejected (no transitions from these)

## Overlap Detection

```js
function hasOverlap(existingStart, existingEnd, newStart, newEnd) {
  return newStart < existingEnd && newEnd > existingStart;
}
```

## Related Entities

- [[RentalRequest]]
- [[Vehicle]]
- [[User]]

## Related API

- [[request-routes]]

## Diagrams

- [[06-activity-rental-lifecycle]]
- [[08-sequence-rental-request]]
