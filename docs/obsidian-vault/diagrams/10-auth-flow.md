---
tags: [diagram, auth]
---
# Authentication Flow Diagram

Detailed authentication flow covering client storage, route guards, token validation, and error interceptors.

## Related Modules
- [[Authentication]]
- [[Routing]]

```mermaid
flowchart TD
    Start([User opens app]) --> HasToken{Token in localStorage?}
    HasToken -->|No| ShowPublic["Show public pages"]
    HasToken -->|Yes| VerifyToken["GET /api/auth/me"]
    VerifyToken --> ValidToken{Token valid?}
    ValidToken -->|No| ClearToken["Clear token, redirect to /login"]
    ValidToken -->|Yes| SetContext["Set user in AuthContext"]
    SetContext --> AccessRoute{Protected route?}
    AccessRoute -->|No| RenderPage["Render page"]
    AccessRoute -->|Yes| CheckRole{User has required role?}
    CheckRole -->|No| Show403["Show 403 Access Denied"]
    CheckRole -->|Yes| RenderPage

    ShowPublic --> LoginClick[User clicks Login]
    LoginClick --> SubmitCreds["POST /api/auth/login"]
    SubmitCreds --> ServerVerify{Credentials valid?}
    ServerVerify -->|No| ShowError["Show error"]
    ServerVerify -->|Yes| IssueJWT["Server issues JWT"]
    IssueJWT --> StoreToken["Store token in localStorage"]
    StoreToken --> SetContext

    subgraph "Request Interceptor"
        AxiosReq["Every API request"] --> AttachToken["Attach Authorization: Bearer token"]
    end

    subgraph "Response Interceptor"
        AxiosRes["API returns 401"] --> AutoLogout["Clear token, redirect /login"]
    end
```
