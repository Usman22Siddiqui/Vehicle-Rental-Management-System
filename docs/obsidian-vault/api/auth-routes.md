---
tags: [api, auth, backend]
---
# Auth Routes

Authentication endpoints at `/api/auth`.

## Endpoints

| Method | Path | Auth | Role | Description |
|---|---|---|---|---|
| POST | `/api/auth/register` | No | — | Customer self-registration |
| POST | `/api/auth/login` | No | — | Login, returns JWT token |
| GET | `/api/auth/me` | Yes | Any | Get current user from token |

## Request/Response

### Register
```json
// Request
{ "name": "John", "email": "john@example.com", "password": "secret123" }
// Response 201
{ "message": "Registration successful.", "user": {...}, "token": "jwt..." }
// Error 409
{ "error": "An account with this email already exists." }
```

### Login
```json
// Request
{ "email": "admin@rental.com", "password": "Admin@123" }
// Response 200
{ "message": "Login successful.", "user": {...}, "token": "jwt..." }
```

## Related Entities

- [[User]]

## Related Module

- [[Authentication]]
