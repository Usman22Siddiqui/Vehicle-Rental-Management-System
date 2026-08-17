---
tags: [diagram, workflow]
---
# Activity Diagram — Rental Request Lifecycle

Documents the activity flow from customer date selection through validation, overlap check, and admin review.

## Related Modules & Entities
- [[Rental-Workflow]]
- [[RentalRequest]]
- [[Vehicle]]

```mermaid
flowchart TD
    Start([Customer browses vehicles]) --> Select[Select Vehicle]
    Select --> PickDates[Choose Start & End Dates]
    PickDates --> ClientValidate{Client-side validation}
    ClientValidate -->|Invalid| ShowError[Show inline errors]
    ShowError --> PickDates
    ClientValidate -->|Valid| SubmitRequest[POST /api/requests]
    SubmitRequest --> ServerValidate{Server validates dates}
    ServerValidate -->|Invalid dates| Return400[400 Bad Request]
    ServerValidate -->|Valid| OverlapCheck{Check date overlaps}
    OverlapCheck -->|Conflict exists| Return409[409 Conflict with message]
    OverlapCheck -->|No conflict| CreatePending[Create request with status=pending]
    CreatePending --> Notify[Request appears in Admin dashboard]
    Notify --> AdminReview{Admin reviews request}
    AdminReview -->|Approve| ReCheckOverlap{Re-check overlaps at approval}
    ReCheckOverlap -->|Conflict| ApprovalConflict[409: Cannot approve]
    ReCheckOverlap -->|Clear| SetApproved[Status → approved]
    AdminReview -->|Reject| SetRejected[Status → rejected]
    SetApproved --> Done([Customer notified])
    SetRejected --> Done
    Return400 --> PickDates
    Return409 --> PickDates
```
