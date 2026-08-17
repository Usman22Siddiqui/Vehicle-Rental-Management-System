---
tags: [backend, auth, frontend]
---
# Authentication

JWT-based authentication with bcrypt password hashing and role-based access control.

## How It Works

1. Customer self-registers via `POST /api/auth/register` (role fixed to 'customer')
2. Any user logs in via `POST /api/auth/login` receiving a JWT token
3. Token contains `{ id, role }`, signed with `JWT_SECRET`, expires per `JWT_EXPIRES_IN`
4. Frontend stores token in localStorage, Axios interceptor attaches it to all requests
5. Backend `auth.middleware.js` verifies token, attaches `req.user`
6. `role.middleware.js` checks `req.user.role` against allowed roles

## Related Entities

- [[User]] — Authenticated entity

## Related API

- [[auth-routes]]

## Frontend Components

- AuthContext: holds user state, login(), logout(), register()
- ProtectedRoute: checks auth + role before rendering
- Axios interceptor: auto-attaches Bearer token, catches 401 → auto-logout

## Diagrams

- [[07-sequence-login]]
- [[10-auth-flow]]
