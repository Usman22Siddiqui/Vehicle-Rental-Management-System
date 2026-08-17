---
tags: [diagram, deployment]
---
# Deployment Diagram

Documents production deployment topology including Reverse Proxy (Nginx), App Server (Node/PM2), DB (PostgreSQL), and Cloud Storage.

## Related Modules
- [[13-deployment]]

```mermaid
graph TB
    subgraph Internet["🌐 Internet"]
        Users["Users / Browsers"]
    end

    subgraph CDN["📦 CDN / Static Hosting"]
        StaticFiles["React Build (dist/)"]
    end

    subgraph AppServer["🖥️ Application Server"]
        NodeProcess["Node.js / Express"]
        PM2["PM2 Process Manager"]
        PM2 --> NodeProcess
    end

    subgraph DBServer["🗄️ Database Server"]
        PostgreSQL[(PostgreSQL)]
    end

    subgraph CloudStorage["☁️ Cloud Storage (Optional)"]
        S3["AWS S3 / Cloudinary"]
    end

    subgraph ReverseProxy["🔀 Reverse Proxy"]
        Nginx["Nginx"]
    end

    Users -->|HTTPS| Nginx
    Nginx -->|"/api/*"| NodeProcess
    Nginx -->|"/*"| StaticFiles
    NodeProcess -->|SQL| PostgreSQL
    NodeProcess -->|Upload| S3
    StaticFiles -->|API calls| NodeProcess
```
