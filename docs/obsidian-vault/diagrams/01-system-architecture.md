---
tags: [diagram, architecture]
---
# System Architecture Diagram

Documents the high-level architecture across Client, Server, Database, and Storage layers.

## Related Modules & Entities
- [[Authentication]]
- [[Vehicle-CRUD]]
- [[File-Upload]]
- [[User]]
- [[Vehicle]]

```mermaid
graph TB
    subgraph Client["🌐 Client Layer"]
        Browser["Browser / React SPA"]
        RR["React Router"]
        Axios["Axios HTTP Client"]
        AuthCtx["AuthContext"]
    end

    subgraph Server["⚙️ Server Layer"]
        Express["Express.js API"]
        AuthMW["Auth Middleware"]
        RoleMW["Role Middleware"]
        Controllers["Controllers"]
        Sequelize["Sequelize ORM"]
        Multer["Multer Upload"]
    end

    subgraph Database["🗄️ Database Layer"]
        DB[(SQLite / PostgreSQL)]
    end

    subgraph Storage["📁 File Storage"]
        Uploads["Local Disk / S3"]
    end

    Browser --> |HTTP/HTTPS| Express
    Express --> AuthMW
    AuthMW --> RoleMW
    RoleMW --> Controllers
    Controllers --> Sequelize
    Sequelize --> DB
    Controllers --> Multer
    Multer --> Uploads
```
