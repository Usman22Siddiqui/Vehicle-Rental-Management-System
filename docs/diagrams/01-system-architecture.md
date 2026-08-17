# System Architecture Diagram

This diagram shows the high-level architecture of the Vehicle Rental Management System, including client, server, database, and file storage layers.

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
