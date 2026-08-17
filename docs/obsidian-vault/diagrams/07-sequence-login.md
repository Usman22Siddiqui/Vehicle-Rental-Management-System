---
tags: [diagram, sequence, auth]
---
# Sequence Diagram — User Login

Documents user authentication sequence between Browser, Express API, Auth Middleware, and Database.

## Related Modules & API
- [[Authentication]]
- [[auth-routes]]
- [[User]]

```mermaid
sequenceDiagram
    actor User
    participant Browser as React Client
    participant API as Express Server
    participant Auth as Auth Middleware
    participant DB as Database

    User->>Browser: Enter email & password
    Browser->>Browser: Client-side validation
    Browser->>API: POST /api/auth/login {email, password}
    API->>DB: Find user by email
    DB-->>API: User record (or null)
    
    alt User not found
        API-->>Browser: 401 {error: "Invalid email or password"}
        Browser-->>User: Show error message
    else User found
        API->>API: bcrypt.compare(password, passwordHash)
        alt Password mismatch
            API-->>Browser: 401 {error: "Invalid email or password"}
            Browser-->>User: Show error message
        else Password matches
            API->>API: jwt.sign({id, role}, JWT_SECRET)
            API-->>Browser: 200 {user, token}
            Browser->>Browser: Store token in localStorage
            Browser->>Browser: Update AuthContext
            Browser-->>User: Redirect to /dashboard/{role}
        end
    end
```
