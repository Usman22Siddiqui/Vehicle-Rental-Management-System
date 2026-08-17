---
tags: [diagram, architecture]
---
# Client-Server Architecture Diagram

Documents the REST API communication pattern between React Client and Express Server.

## Related Modules & API
- [[Authentication]]
- [[auth-routes]]
- [[vehicle-routes]]
- [[request-routes]]

```mermaid
graph LR
    subgraph Client["React Client :5173"]
        Pages["Pages & Components"]
        Services["API Services"]
        State["Auth Context / State"]
    end

    subgraph Server["Express Server :5000"]
        Routes["API Routes"]
        Middleware["Middleware Stack"]
        Controllers["Controllers"]
        Models["Sequelize Models"]
    end

    subgraph DB["Database"]
        SQLite[(SQLite)]
    end

    Pages --> Services
    Services -->|"REST API (JSON)"| Routes
    Routes --> Middleware
    Middleware --> Controllers
    Controllers --> Models
    Models --> SQLite

    Routes -->|"JSON Response"| Services
    Services --> State
    State --> Pages
```
