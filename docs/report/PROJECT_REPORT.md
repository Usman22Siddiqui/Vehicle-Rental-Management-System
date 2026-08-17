# Vehicle Rental Management System — Project Report

---

## 1. Project Overview

The Vehicle Rental Management System (AutoRent) is a full-stack web application that enables customers to browse and rent vehicles, vehicle managers to manage their fleet, and administrators to oversee the entire platform. Built with React, Node.js/Express, and Sequelize ORM, it demonstrates modern full-stack development practices including JWT authentication, role-based access control, RESTful API design, and responsive UI.

---

## 2. Problem Statement

Vehicle rental businesses need a centralized digital platform to:
- Allow customers to discover, compare, and rent vehicles online
- Enable fleet managers to list and manage their vehicles independently
- Provide administrators with oversight tools for users, vehicles, and rental transactions
- Enforce booking integrity through date overlap detection and request approval workflows

Without such a system, businesses rely on manual processes prone to double-bookings, poor visibility into fleet utilization, and inconsistent customer experiences.

---

## 3. Objectives

1. Build a secure authentication system with JWT tokens and role-based permissions
2. Implement full CRUD operations for vehicles with image upload support
3. Create a rental request workflow with date overlap detection and admin approval
4. Develop role-specific dashboards with real-time statistics
5. Provide advanced search, filtering, sorting, and pagination for vehicle discovery
6. Ensure responsive, premium-quality UI across all device sizes
7. Demonstrate proper separation of concerns with a clean architecture

---

## 4. Functional Requirements

### Authentication
- Customer self-registration with email uniqueness validation
- JWT-based login with role-encoded tokens
- Protected route access based on user roles
- Auto-logout on token expiration

### Vehicle Management
- Full CRUD for vehicles (admin: any, manager: own only)
- Image upload with MIME type and size validation
- Category and brand-based organization

### Rental Requests
- Customer submits rental requests with date ranges
- Overlap detection against pending and approved bookings
- Admin-only approval/rejection with state machine enforcement
- Re-validation at approval time to prevent race conditions

### Search & Discovery
- Keyword search across vehicle name, brand, model, and description
- Category and brand filtering
- Price sorting (ascending/descending)
- Server-side pagination

### Dashboards
- Admin: global platform statistics (users, vehicles, requests)
- Manager: own fleet statistics
- Customer: personal rental activity

---

## 5. Non-Functional Requirements

| Requirement | Implementation |
|---|---|
| **Security** | Passwords hashed with bcrypt (cost factor 10+). JWT tokens expire after 24h. Role enforcement on every protected endpoint. |
| **Performance** | Sequelize `findAndCountAll` for efficient pagination. Debounced search (400ms) to reduce API calls. |
| **Scalability** | Sequelize supports SQLite (dev) and PostgreSQL (production) with zero code changes. Multer configured for S3 swap path. |
| **Validation** | Backend is source of truth. All inputs validated server-side. Frontend validation is UX enhancement only. |
| **File Limits** | Vehicle images capped at 5MB. Only JPEG/PNG accepted. Stored on disk with unique filenames. |
| **Pagination** | Default 12 items per page for vehicle listings, 20 for admin tables. Configurable via query parameters. |
| **Error Handling** | Consistent `{ error: string }` JSON shape. Status codes: 200, 201, 400, 401, 403, 404, 409, 500. |

---

## 6. Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React 18 | Component-based UI |
| Routing | React Router v6 | Client-side navigation |
| HTTP Client | Axios | API communication with interceptors |
| Styling | Vanilla CSS | Custom design system with variables |
| Backend | Node.js + Express | REST API server |
| ORM | Sequelize v6 | Database abstraction |
| Database | SQLite / PostgreSQL | Relational data storage |
| Authentication | JWT + bcryptjs | Token-based auth |
| File Upload | Multer | Disk-based image storage |
| Build Tool | Vite | Fast frontend bundling |

---

## 7. Database Design

The system uses four main entities with the following relationships:

- **User** (1:N) **Vehicle** — A manager manages multiple vehicles
- **Category** (1:N) **Vehicle** — Each vehicle belongs to one category
- **User** (1:N) **RentalRequest** — A customer submits multiple requests
- **Vehicle** (1:N) **RentalRequest** — Each vehicle can have multiple requests
- **User** (1:N) **RentalRequest** — An admin reviews multiple requests

See `docs/diagrams/03-erd.md` for the full Entity Relationship Diagram.

---

## 8. Authentication Flow

1. User submits credentials to `POST /api/auth/login`
2. Server verifies email exists, then compares bcrypt hashes
3. On success, server signs JWT with `{ id, role }` payload
4. Client stores token in localStorage
5. Axios interceptor attaches `Authorization: Bearer` header to all requests
6. Server's auth middleware decodes token and attaches `req.user`
7. Role middleware validates `req.user.role` against route requirements
8. Response interceptor catches 401 → auto-logout and redirect to /login

See `docs/diagrams/10-auth-flow.md` for the full Authentication Flow Diagram.

---

## 9. API Design

The API follows RESTful conventions with consistent JSON responses. See the complete API table in `README.md`.

Key design decisions:
- All list endpoints support pagination via `?page=&limit=` query params
- Vehicle search combines keyword, category, brand, and sort in a single endpoint
- Rental requests are role-scoped: the same `GET /api/requests` endpoint returns different data based on the authenticated user's role
- Approval/rejection uses PATCH (partial update) rather than PUT (full replace)

---

## 10. Frontend Architecture

The React application follows a modular architecture:

- **Context Layer**: AuthContext provides user state and auth methods globally
- **Service Layer**: Axios-based API services abstract HTTP communication
- **Component Layer**: Reusable UI components (VehicleCard, StatCard, StatusBadge)
- **Page Layer**: Feature-specific pages organized by role
- **Route Layer**: Protected routes with role-based access guards

See `docs/diagrams/11-component-hierarchy.md` for the component tree.

---

## 11. Backend Architecture

The Express backend follows the MVC pattern:

- **Routes**: Define HTTP method + path + middleware chain
- **Middleware**: Auth verification, role checking, file upload handling, validation
- **Controllers**: Business logic and database operations
- **Models**: Sequelize model definitions with associations
- **Utils**: Shared utilities (overlap check, async handler, response helpers)

Cross-cutting concerns:
- All async handlers wrapped in `asyncHandler` for automatic error propagation
- Global error middleware normalizes errors into consistent JSON responses
- Static file serving for uploaded images via `/uploads/` path

---

## 12. Folder Structure

```
vehicle-rental-system/
├── server/
│   ├── config/db.js
│   ├── models/index.js
│   ├── seeders/seed.js
│   ├── routes/*.routes.js
│   ├── controllers/*.controller.js
│   ├── middleware/*.middleware.js
│   ├── utils/
│   ├── uploads/
│   ├── app.js
│   └── server.js
├── client/src/
│   ├── components/
│   ├── pages/{admin,manager,customer}/
│   ├── hooks/
│   ├── services/
│   ├── context/AuthContext.jsx
│   └── routes/AppRoutes.jsx
└── docs/{report,diagrams,obsidian-vault}/
```

---

## 13. Challenges Faced

1. **Date overlap race conditions**: When two customers request the same vehicle for overlapping dates simultaneously, both requests could pass the initial overlap check. Solved by re-checking overlaps at approval time (not just submission time), ensuring the admin sees the true availability state.

2. **Role-based route guarding**: Ensuring both frontend and backend enforce role permissions consistently. The frontend's ProtectedRoute component prevents rendering, but the server's role middleware is the actual security boundary — never trusting client-side checks alone.

3. **Image upload validation**: Multer's error handling for file size and MIME type validation required custom error middleware to translate Multer-specific errors into consistent API response shapes.

4. **Sequelize enum handling with SQLite**: SQLite doesn't natively support ENUM types. Sequelize handles this transparently but required testing to ensure enum validation still works at the application layer.

5. **Token persistence and hydration**: On page reload, the AuthContext needs to rehydrate user state from the stored JWT. Implemented a `/api/auth/me` endpoint to validate the token and fetch fresh user data rather than just decoding the JWT payload (which could be stale).

6. **Manager vehicle scoping**: Managers should only see and modify their own vehicles, but the same vehicle list endpoint serves all roles. Solved by adding ownership checks in controllers rather than filtering in routes, keeping the API surface clean.

---

## 14. Future Improvements

1. **HttpOnly Cookies**: Replace localStorage token storage with secure, HttpOnly cookies to prevent XSS token theft
2. **Cloud Storage**: Migrate image uploads from local disk to AWS S3 or Cloudinary for production scalability
3. **Payment Integration**: Add Stripe or PayPal for online payment processing
4. **Refresh Tokens**: Implement refresh token rotation for seamless session extension
5. **Rate Limiting**: Add express-rate-limit to protect against brute force and DDoS attacks
6. **Email Notifications**: Send transactional emails on registration, request submission, and approval/rejection
7. **Real-time Updates**: Use WebSockets (Socket.io) for live notification delivery
8. **Testing Suite**: Add Jest + Supertest for backend API testing, React Testing Library for component testing
9. **Internationalization**: Multi-language support with i18next
10. **Analytics Dashboard**: Add rental trend charts and fleet utilization metrics

---

## 15. Conclusion

The Vehicle Rental Management System successfully demonstrates a production-grade full-stack application with:

- Secure JWT-based authentication with bcrypt password hashing
- Complete CRUD operations following RESTful API conventions
- A robust rental request workflow with overlap detection and admin approval
- Role-specific dashboards providing actionable insights
- A premium, responsive dark-mode UI with modern design patterns
- Comprehensive documentation including architectural diagrams and an Obsidian vault

The application architecture supports horizontal scaling through its stateless JWT authentication, database-agnostic ORM layer, and configurable file storage. With the documented future improvements (cloud storage, payment integration, real-time updates), the system provides a solid foundation for a production vehicle rental platform.
