# CRUD Request Lifecycle Diagram

Generic diagram showing how CRUD operations flow through the application layers.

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
