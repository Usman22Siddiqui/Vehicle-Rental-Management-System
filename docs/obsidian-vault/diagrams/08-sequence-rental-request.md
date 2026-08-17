---
tags: [diagram, sequence, workflow]
---
# Sequence Diagram — Vehicle Rental Request

Documents sequence flow for submitting, validating overlap, and approving/rejecting a rental request.

## Related Modules & Entities
- [[Rental-Workflow]]
- [[RentalRequest]]
- [[request-routes]]

```mermaid
sequenceDiagram
    actor Customer
    participant Client as React Client
    participant API as Express Server
    participant DB as Database
    actor Admin

    Customer->>Client: Select dates, click "Request Rental"
    Client->>Client: Validate dates (future, start < end)
    Client->>API: POST /api/requests {vehicleId, startDate, endDate}
    API->>API: Validate dates server-side
    API->>DB: Find approved/pending requests for vehicle
    DB-->>API: Existing requests list
    API->>API: hasOverlap() check
    
    alt Overlap detected
        API-->>Client: 409 {error: "Vehicle already booked..."}
        Client-->>Customer: Show conflict near date picker
    else No overlap
        API->>DB: Create RentalRequest (status: pending)
        DB-->>API: New request record
        API-->>Client: 201 {request}
        Client-->>Customer: "Request submitted successfully"
    end

    Note over Admin: Admin reviews pending requests
    Admin->>Client: Click Approve/Reject
    Client->>API: PATCH /api/requests/:id/approve

    API->>API: Check status === 'pending'
    API->>DB: Re-check approved requests for overlap
    DB-->>API: Existing approved requests
    API->>API: hasOverlap() re-check
    
    alt Race condition overlap
        API-->>Client: 409 {error: "Cannot approve — dates overlap"}
        Client-->>Admin: Show error
    else Clear
        API->>DB: Update status=approved, reviewedBy, reviewedAt
        API-->>Client: 200 {message: "Request approved"}
        Client-->>Admin: Update table row
    end
```
