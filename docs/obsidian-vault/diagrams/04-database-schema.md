---
tags: [diagram, database]
---
# Database Schema Diagram

Detailed schema diagram showing tables, columns, constraints, and foreign key relations.

## Related Entities
- [[User]]
- [[Vehicle]]
- [[Category]]
- [[RentalRequest]]

```mermaid
classDiagram
    class users {
        +int id PK
        +string name NOT NULL
        +string email UNIQUE
        +string passwordHash NOT NULL
        +enum role admin|manager|customer
        +datetime createdAt
        +datetime updatedAt
    }

    class categories {
        +int id PK
        +string name UNIQUE
        +datetime createdAt
        +datetime updatedAt
    }

    class vehicles {
        +int id PK
        +string name NOT NULL
        +string brand NOT NULL
        +string model NOT NULL
        +int year
        +enum transmission automatic|manual
        +enum fuelType petrol|diesel|electric|hybrid
        +decimal dailyPrice NOT NULL
        +enum availabilityStatus available|unavailable
        +text description
        +string imageUrl
        +int categoryId FK
        +int managerId FK
        +datetime createdAt
        +datetime updatedAt
    }

    class rental_requests {
        +int id PK
        +date startDate NOT NULL
        +date endDate NOT NULL
        +enum status pending|approved|rejected
        +datetime reviewedAt
        +int customerId FK
        +int vehicleId FK
        +int reviewedBy FK
        +datetime createdAt
        +datetime updatedAt
    }

    users "1" --> "*" vehicles : managerId
    categories "1" --> "*" vehicles : categoryId
    users "1" --> "*" rental_requests : customerId
    vehicles "1" --> "*" rental_requests : vehicleId
    users "1" --> "*" rental_requests : reviewedBy
```
