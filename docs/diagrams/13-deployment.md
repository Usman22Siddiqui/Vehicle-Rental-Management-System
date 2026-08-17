# Deployment Diagram

Shows the deployment topology for production: client, server, database, and optional cloud storage.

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
