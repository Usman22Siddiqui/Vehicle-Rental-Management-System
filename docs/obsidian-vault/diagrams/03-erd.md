---
tags: [diagram, database]
---
# Entity Relationship Diagram (ERD)

Documents data entities and relationships.

## Related Entities
- [[User]]
- [[Vehicle]]
- [[Category]]
- [[RentalRequest]]

```mermaid
erDiagram
    USER {
        int id PK
        string name
        string email UK
        string passwordHash
        enum role
        datetime createdAt
        datetime updatedAt
    }

    CATEGORY {
        int id PK
        string name UK
        datetime createdAt
        datetime updatedAt
    }

    VEHICLE {
        int id PK
        string name
        string brand
        string model
        int year
        enum transmission
        enum fuelType
        decimal dailyPrice
        enum availabilityStatus
        text description
        string imageUrl
        int categoryId FK
        int managerId FK
        datetime createdAt
        datetime updatedAt
    }

    RENTAL_REQUEST {
        int id PK
        date startDate
        date endDate
        enum status
        datetime reviewedAt
        int customerId FK
        int vehicleId FK
        int reviewedBy FK
        datetime createdAt
        datetime updatedAt
    }

    USER ||--o{ VEHICLE : "manages"
    CATEGORY ||--o{ VEHICLE : "categorizes"
    USER ||--o{ RENTAL_REQUEST : "submits"
    VEHICLE ||--o{ RENTAL_REQUEST : "requested for"
    USER ||--o{ RENTAL_REQUEST : "reviews"
```
