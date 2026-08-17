---
tags: [diagram, structure]
---
# Folder Structure Diagram

Structural representation of server, client, and docs folders.

## Related Modules
- [[00-MOC]]

```mermaid
graph TD
    Root["vehicle-rental-system/"]
    Root --> Server["server/"]
    Root --> Client["client/"]
    Root --> Docs["docs/"]
    Root --> README["README.md"]
    Root --> GitIgnore[".gitignore"]
    Root --> EnvExample[".env.example"]

    Server --> Config["config/"]
    Config --> DbJs["db.js"]
    Server --> Models["models/"]
    Models --> ModelsIndex["index.js (User, Category, Vehicle, RentalRequest)"]
    Server --> Seeders["seeders/"]
    Seeders --> SeedJs["seed.js"]
    Server --> Routes["routes/"]
    Routes --> AuthRoutes["auth.routes.js"]
    Routes --> VehicleRoutes["vehicles.routes.js"]
    Routes --> RequestRoutes["requests.routes.js"]
    Routes --> UserRoutes["users.routes.js"]
    Routes --> CategoryRoutes["categories.routes.js"]
    Routes --> DashRoutes["dashboard.routes.js"]
    Server --> Controllers["controllers/"]
    Server --> Middleware["middleware/"]
    Middleware --> AuthMW["auth.middleware.js"]
    Middleware --> RoleMW["role.middleware.js"]
    Middleware --> UploadMW["upload.middleware.js"]
    Middleware --> ErrorMW["error.middleware.js"]
    Server --> Utils["utils/"]
    Server --> AppJs["app.js"]
    Server --> ServerJs["server.js"]

    Client --> Src["src/"]
    Src --> Components["components/"]
    Src --> Pages["pages/"]
    Src --> Hooks["hooks/"]
    Src --> Services["services/"]
    Src --> Context["context/"]
    Src --> RoutesDir["routes/"]

    Docs --> Report["report/"]
    Docs --> Diagrams["diagrams/"]
    Docs --> Vault["obsidian-vault/"]
```
