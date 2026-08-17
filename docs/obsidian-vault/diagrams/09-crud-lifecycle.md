---
tags: [diagram, crud]
---
# CRUD Request Lifecycle Diagram

Generic request lifecycle pattern translating client UI triggers to Sequelize queries and responses.

## Related Modules
- [[Vehicle-CRUD]]
- [[user-routes]]
- [[category-routes]]

```mermaid
flowchart LR
    subgraph Client["Client (React)"]
        UI["UI Component"] --> Service["API Service"]
    end

    subgraph Server["Server (Express)"]
        Route["Route Handler"] --> AuthMW["Auth Middleware"]
        AuthMW --> RoleMW["Role Middleware"]
        RoleMW --> ValidMW["Validate Middleware"]
        ValidMW --> Controller["Controller"]
        Controller --> Model["Sequelize Model"]
    end

    subgraph Database["Database"]
        DB[(SQLite/PostgreSQL)]
    end

    Service -->|"HTTP Request"| Route
    Model -->|"SQL Query"| DB
    DB -->|"Result"| Model
    Model -->|"Data"| Controller
    Controller -->|"JSON Response"| Service
    Service -->|"State Update"| UI
```
