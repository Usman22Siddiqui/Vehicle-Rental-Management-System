# MASTER BUILD SPEC — Vehicle Rental Management System
### For: Google Antigravity (Agent-first IDE)
### Starting state: empty project folder

---

## 0. HOW TO USE THIS DOCUMENT (read this first, Agent)

You are an autonomous coding agent building a **full-stack Vehicle Rental Management System** from an empty folder, end to end: backend, frontend, database, authentication, file uploads, documentation, architectural diagrams, a project report, and an Obsidian knowledge vault linking all of it together.

Work in this order, and produce a `PLAN.md` artifact first (Antigravity Planning Mode) before writing code:

1. Scaffold repo structure (Section 3).
2. Database schema + models (Section 5).
3. Backend: auth → vehicles CRUD → rental requests → search/filter → file upload → dashboards API (Section 6).
4. Frontend: auth flow → routing → role dashboards → vehicle browsing/search → rental request flow (Section 7).
5. Validation + error handling pass (Section 8).
6. Documentation: README, project report, all diagrams (Sections 9–11).
7. Obsidian vault generating the cross-links between every module, entity, endpoint, and diagram (Section 12).
8. Final acceptance checklist (Section 13) — do not consider the project complete until every box is satisfied.

Commit to git after each major phase with descriptive commit messages. Use the browser-testing capability to click through each role's flow (register → login → browse → request → approve/reject) before marking a phase done, and save the recording/screenshots as Artifacts.

---

## 1. PROJECT OVERVIEW

**Problem statement:** Build a platform where customers can browse and rent vehicles, vehicle managers can manage their fleet and see requests for their vehicles, and administrators oversee users, all vehicles, and approve/reject rental requests.

**Objectives:**
- Demonstrate authentication, authorization, CRUD, REST APIs, React, relational database design, file uploads, search/filtering, validation, responsive UI, and full-stack architecture.
- Ship a project that looks and behaves like it could go to a real client.

---

## 2. TECHNOLOGY STACK

| Layer | Technology |
|---|---|
| Frontend | React, React Router, Axios, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| ORM | Sequelize (NOT Mongoose — use `sequelize.define` / model classes, `findByPk`, `id` primary keys, migrations, `belongsTo`/`hasMany`/`belongsToMany` associations) |
| Auth | JWT (access token), bcrypt (password hashing) |
| File uploads | Multer (disk storage for dev; document an S3/Cloudinary swap path) |
| Version control | Git, GitHub |

---

## 3. REPOSITORY STRUCTURE

```
vehicle-rental-system/
├── server/
│   ├── config/            # db.js (Sequelize instance), env loader
│   ├── models/            # User, Vehicle, Category, RentalRequest + associations
│   ├── migrations/        # Sequelize migrations
│   ├── seeders/           # demo data (admin user, sample vehicles/categories)
│   ├── routes/            # auth.routes.js, vehicles.routes.js, requests.routes.js, users.routes.js, categories.routes.js
│   ├── controllers/       # matching *.controller.js per route file
│   ├── middleware/        # auth.middleware.js (JWT verify), role.middleware.js (RBAC), upload.middleware.js (multer), error.middleware.js, validate.middleware.js
│   ├── utils/              # overlap-check.js, response.js, asyncHandler.js
│   ├── uploads/            # vehicle images (gitignored, .gitkeep only)
│   ├── app.js
│   └── server.js
├── client/
│   └── src/
│       ├── components/     # VehicleCard, StatCard, Sidebar, Navbar, ProtectedRoute, StatusBadge, etc.
│       ├── pages/           # Home, Login, Register, VehicleList, VehicleDetail, admin/*, manager/*, customer/*
│       ├── hooks/            # useAuth, useVehicles, useDebounce
│       ├── services/          # api.js (axios instance + interceptor), auth.service.js, vehicles.service.js, requests.service.js
│       ├── context/            # AuthContext
│       ├── routes/              # AppRoutes.jsx
│       ├── utils/                 # dateOverlap.js (frontend pre-check), formatters.js
│       └── assets/
├── docs/
│   ├── report/                 # PROJECT_REPORT.md (Section 10)
│   ├── diagrams/                # all Mermaid diagrams (Section 11), one .md per diagram + rendered .png export
│   └── obsidian-vault/            # Section 12
├── README.md
├── .env.example
└── .gitignore
```

---

## 4. USER ROLES & PERMISSIONS MATRIX

| Action | Admin | Vehicle Manager | Customer |
|---|:---:|:---:|:---:|
| Register / Login | — (seeded) | — (created by Admin) | ✅ |
| Manage users | ✅ | ❌ | ❌ |
| Add/Edit/Delete vehicles | ✅ (any) | ✅ (own only) | ❌ |
| Upload vehicle images | ✅ | ✅ | ❌ |
| Browse/search/filter vehicles | ✅ | ✅ | ✅ |
| Submit rental request | ❌ | ❌ | ✅ |
| View all rental requests | ✅ | own vehicles only | own requests only |
| Approve/Reject requests | ✅ | ❌ | ❌ |
| View dashboard stats | ✅ (global) | ✅ (own fleet) | ✅ (own rentals) |

Enforce every row server-side via `role.middleware.js`. Never trust the frontend check alone.

---

## 5. DATABASE DESIGN

### 5.1 Entities

**User**: `id, name, email (unique), passwordHash, role enum('admin','manager','customer'), createdAt, updatedAt`

**Category**: `id, name (unique)`

**Vehicle**: `id, name, brand, model, year, categoryId (FK→Category), transmission enum('automatic','manual'), fuelType enum('petrol','diesel','electric','hybrid'), dailyPrice decimal, availabilityStatus enum('available','unavailable'), description text, imageUrl, managerId (FK→User), createdAt, updatedAt`

**RentalRequest**: `id, customerId (FK→User), vehicleId (FK→Vehicle), startDate, endDate, status enum('pending','approved','rejected') default 'pending', reviewedBy (FK→User, nullable), reviewedAt (nullable), createdAt, updatedAt`

### 5.2 Relationships
- User (manager) 1—N Vehicle
- Category 1—N Vehicle
- User (customer) 1—N RentalRequest
- Vehicle 1—N RentalRequest
- User (admin, as reviewer) 1—N RentalRequest (reviewedBy)

### 5.3 Sequelize association example (translate ALL handbook Mongoose examples to this style)

```js
// models/vehicle.model.js
module.exports = (sequelize, DataTypes) => {
  const Vehicle = sequelize.define('Vehicle', {
    name: { type: DataTypes.STRING, allowNull: false },
    brand: DataTypes.STRING,
    model: DataTypes.STRING,
    year: DataTypes.INTEGER,
    transmission: DataTypes.ENUM('automatic', 'manual'),
    fuelType: DataTypes.ENUM('petrol', 'diesel', 'electric', 'hybrid'),
    dailyPrice: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    availabilityStatus: { type: DataTypes.ENUM('available', 'unavailable'), defaultValue: 'available' },
    description: DataTypes.TEXT,
    imageUrl: DataTypes.STRING,
  });

  Vehicle.associate = (models) => {
    Vehicle.belongsTo(models.Category, { foreignKey: 'categoryId' });
    Vehicle.belongsTo(models.User, { as: 'manager', foreignKey: 'managerId' });
    Vehicle.hasMany(models.RentalRequest, { foreignKey: 'vehicleId' });
  };
  return Vehicle;
};
```

Do this same translation for User, Category, and RentalRequest models. Use `sequelize-cli` migrations, not `sync({alter:true})`, for anything beyond local dev.

---

## 6. BACKEND REQUIREMENTS

### 6.1 Authentication (`/api/auth`)
- `POST /register` — customers only self-register; hash password with bcrypt (cost 10+); reject duplicate email (409).
- `POST /login` — verify bcrypt hash, issue JWT `{ id, role }` signed with `JWT_SECRET`, expiry via `JWT_EXPIRES_IN` env var.
- `POST /logout` — stateless; frontend clears token (document this clearly).
- `auth.middleware.js` — verifies `Authorization: Bearer <token>`, attaches `req.user`, returns 401 on missing/invalid/expired token.
- `role.middleware.js` — `requireRole('admin','manager')` factory returning 403 on mismatch.

### 6.2 Vehicles (`/api/vehicles`) — full CRUD per the handbook's CRUD pattern (Module 4.1), translated to Sequelize
- `GET /` — public, supports `?q=&category=&brand=&sort=&page=&limit=` (Module 4.4 pattern, Sequelize `Op.iLike` for keyword, `findAndCountAll` for pagination).
- `GET /:id` — public, 404 if missing.
- `POST /` — admin or manager only; manager's vehicles auto-tagged with `managerId = req.user.id`.
- `PUT /:id` — admin (any) or manager (own only — check `vehicle.managerId === req.user.id`).
- `DELETE /:id` — same ownership rule.
- `POST /:id/image` — Multer upload, validate MIME type (`image/jpeg`, `image/png`) and size (≤5MB), store path not binary (Module 4.3 pattern).

### 6.3 Rental Requests (`/api/requests`)
- `POST /` — customer only. Validate `startDate < endDate`, both in the future. Run the overlap check (Module 4.5) against existing **approved and pending** requests for that vehicle before allowing creation; reject with 409 on conflict.
- `GET /` — role-scoped: admin sees all, manager sees requests for vehicles they own, customer sees their own.
- `PATCH /:id/approve` — admin only; guard: only from `pending` (Module 4.6 state machine); set `reviewedBy`, `reviewedAt`; re-check overlap at approval time (not just at submission time) in case of race conditions; flip vehicle `availabilityStatus` if you model it that way.
- `PATCH /:id/reject` — admin only; same guard.

Overlap util (shared, reused server + as reference client-side):
```js
function hasOverlap(existingStart, existingEnd, newStart, newEnd) {
  return newStart < existingEnd && newEnd > existingStart;
}
```

### 6.4 Users (`/api/users`) — admin only
- List, view, edit role, deactivate/delete.

### 6.5 Categories (`/api/categories`)
- Admin CRUD; public GET for filter dropdowns.

### 6.6 Dashboard stats
- `GET /api/dashboard/admin` — total users, total vehicles, pending requests, approved this month.
- `GET /api/dashboard/manager` — own vehicle count, pending requests on own vehicles.
- `GET /api/dashboard/customer` — active rentals, rental history count.

### 6.7 Cross-cutting backend rules
- Every route wrapped in try/catch (or `asyncHandler`), consistent JSON error shape: `{ error: string }`.
- Status codes: 200 success, 201 created, 400 bad input, 401 unauthenticated, 403 unauthorized, 404 not found, 409 conflict, 500 server error.
- `.env.example` documents `DATABASE_URL, JWT_SECRET, JWT_EXPIRES_IN, PORT, UPLOAD_DIR`.

---

## 7. FRONTEND REQUIREMENTS

### 7.1 Routing (`react-router-dom`)
```
/                          Home (public vehicle browse)
/login  /register           Auth pages
/vehicles                    List + search/filter/pagination
/vehicles/:id                 Detail + "Request Rental" (customer only)
/dashboard/admin/*             ProtectedRoute(role=admin): Overview, Users, Vehicles, Requests
/dashboard/manager/*            ProtectedRoute(role=manager): Overview, My Vehicles, Requests
/dashboard/customer/*             ProtectedRoute(role=customer): Overview, My Requests, Browse
*                                 NotFound
```

### 7.2 Auth
- `AuthContext` holding `user, token, login(), logout()`.
- Axios instance with request interceptor attaching `Authorization: Bearer`; response interceptor catching 401 → auto-logout + redirect `/login`.
- `ProtectedRoute` component checks token presence **and** role before rendering; redirect to `/login` or a 403 page.
- Token in `localStorage` for this project scope (document the HttpOnly-cookie upgrade path in the report's "Future Improvements").

### 7.3 Dashboards (Module 5.10 generic layout, three instances)
- Shared shell: Navbar + collapsible Sidebar + content area.
- Summary `StatCard`s driven by the dashboard stats endpoints.
- Data tables: sortable, paginated, role-scoped (Users table for admin, Vehicles table for admin/manager, Requests table for all three with role-appropriate actions — Approve/Reject buttons only rendered for admin).

### 7.4 Vehicle browsing (customer + public)
- Search bar (debounced), category filter, brand filter, price sort dropdown, pagination controls.
- Vehicle card grid; detail page with image, spec table, date-range picker, "Submit Request" (disabled + tooltip if unauthenticated, redirects to login).

### 7.5 Forms
- Controlled components for Login, Register, Vehicle Add/Edit, Rental Request.
- Client-side validation mirrors backend rules (email format, required fields, password length, `startDate < endDate`) — but never as a substitute for backend validation.
- Inline field-level error display, not just a toast.

### 7.6 Styling
- Tailwind, mobile-first; sidebar collapses to a drawer/bottom nav under `md`; card grids reflow `1 → 2 → 3` columns across breakpoints.

---

## 8. VALIDATION & ERROR HANDLING STANDARDS
- Backend is the source of truth for every rule; frontend validation is UX sugar only.
- Duplicate email → 409 with field-specific message.
- Overlapping booking → 409 with human-readable conflict message (show it near the date picker, not a generic toast).
- Every list/table page must render distinct **loading**, **error**, and **empty** states — never leave a bare blank screen.

---

## 9. README.md — required sections
Project Title · Description · Features · Tech Stack · Installation Instructions · Environment Variables (table, referencing `.env.example`) · Folder Structure (from Section 3) · Running the Backend · Running the Frontend · API Overview (table: method, path, auth required, role) · Screenshots (placeholders `docs/screenshots/*.png` if not yet captured) · Future Improvements · Author Information.

---

## 10. PROJECT REPORT — `docs/report/PROJECT_REPORT.md`
Generate as a full Markdown report (convert to Word/PDF only if separately requested) with these sections, each populated from the real, final implementation — not boilerplate:

1. Project Overview
2. Problem Statement
3. Objectives
4. Functional Requirements
5. Non-Functional Requirements (performance, security, scalability, maintainability — write real ones: e.g. "JWT tokens expire after 24h", "images capped at 5MB", "pagination caps result sets at 20/page by default")
6. Technology Stack
7. Database Design (embed the ERD from Section 11.3)
8. Authentication Flow (embed diagram 11.10)
9. API Design (link to README's API table)
10. Frontend Architecture (embed component hierarchy 11.11)
11. Backend Architecture
12. Folder Structure
13. Challenges Faced (write genuine ones encountered during the build: e.g. race conditions on overlap checks, role-based route guarding, image upload validation)
14. Future Improvements (HttpOnly cookies, cloud storage, payment integration, refresh tokens, rate limiting)
15. Conclusion

---

## 11. REQUIRED ARCHITECTURAL DIAGRAMS
Produce every diagram below as **Mermaid** source saved to `docs/diagrams/<NN>-<name>.md` (fenced ```mermaid block plus one paragraph of prose explaining it), and also export a rendered `.png` into `docs/diagrams/exports/` if the environment supports it.

1. System Architecture Diagram
2. Client–Server Architecture Diagram
3. Entity Relationship Diagram (ERD) — from Section 5
4. Database Schema Diagram
5. Use Case Diagram (per role: Admin, Manager, Customer)
6. Activity Diagram (rental request lifecycle)
7. Sequence Diagram — User Login
8. Sequence Diagram — Vehicle Rental Request (submit → overlap check → pending → admin approves/rejects)
9. CRUD Request Lifecycle Diagram (generic, per Module 4.1 Fig 4.2)
10. Authentication Flow Diagram (per Module 5.8 Fig 5.4)
11. React Component Hierarchy (per Module 5.2 Fig 5.1, specific to this app's actual tree)
12. Folder Structure Diagram (from Section 3)
13. Deployment Diagram (client + server + Postgres + optional cloud storage/CDN)

---

## 12. OBSIDIAN VAULT — `docs/obsidian-vault/`
Build a navigable Obsidian vault documenting how every part of the system connects, using `[[wikilinks]]` between notes. Structure:

```
docs/obsidian-vault/
├── 00-MOC.md                    # Map of Content — index linking every note below
├── entities/
│   ├── User.md
│   ├── Vehicle.md
│   ├── Category.md
│   └── RentalRequest.md
├── modules/
│   ├── Authentication.md
│   ├── Vehicle-CRUD.md
│   ├── Search-and-Filter.md
│   ├── File-Upload.md
│   ├── Rental-Workflow.md
│   └── Dashboards.md
├── api/
│   ├── auth-routes.md
│   ├── vehicle-routes.md
│   ├── request-routes.md
│   ├── user-routes.md
│   └── category-routes.md
├── frontend/
│   ├── Pages.md
│   ├── Components.md
│   └── Routing.md
└── diagrams/
    └── (one note per diagram in Section 11, embedding the mermaid block, linked back to the module/entity it documents)
```

**Linking rules:**
- Each `entities/*.md` note lists its fields, and links to every module and API route that touches it (e.g. `Vehicle.md` links to `[[Vehicle-CRUD]]`, `[[File-Upload]]`, `[[vehicle-routes]]`, `[[RentalRequest]]`).
- Each `modules/*.md` note explains the feature, links to the entities it operates on, the API routes implementing it, and the diagram(s) illustrating it.
- Each `api/*.md` note is a table of endpoints (method, path, auth, role, request/response shape) and links back to its module and the entities involved.
- `00-MOC.md` is the single entry point: three sections ("Entities", "Modules", "API"), each a bullet list of `[[links]]`, plus a top "How the system fits together" paragraph.
- Use Obsidian tags (`#backend`, `#frontend`, `#auth`, `#admin`, `#manager`, `#customer`) on each note's frontmatter for filterability.

Example note skeleton (`modules/Rental-Workflow.md`):
```markdown
---
tags: [backend, workflow]
---
# Rental Workflow

Implements the pending → approved/rejected state machine.

## Related entities
- [[RentalRequest]]
- [[Vehicle]]
- [[User]]

## Related API
- [[request-routes]]

## Diagrams
- ![[08-sequence-rental-request.md]]
- ![[06-activity-rental-lifecycle.md]]
```

---

## 13. DEFINITION OF DONE — final acceptance checklist
- [ ] All three roles can register/login (customer self-registers; admin/manager seeded or admin-created) and hit role-appropriate routes only
- [ ] Full vehicle CRUD works, image upload validates type/size
- [ ] Search, category/brand filter, price sort, and pagination all work together via query params
- [ ] Overlapping rental dates are rejected with a 409 and a clear message
- [ ] Request lifecycle enforced server-side: pending → approved/rejected, only admin can transition, no re-approving a rejected request
- [ ] All three dashboards render real stats and role-scoped tables
- [ ] Every list view has loading/error/empty states
- [ ] Backend re-validates everything the frontend validates
- [ ] README complete with all required sections
- [ ] PROJECT_REPORT.md complete with all 15 sections
- [ ] All 13 diagrams present as Mermaid + exported images
- [ ] Obsidian vault complete, `00-MOC.md` links to every note, no orphaned notes
- [ ] Code pushed to GitHub with real commit history (not one giant commit)
- [ ] `.env.example` present, no real secrets committed
- [ ] App walked through end-to-end via browser testing for each role, artifacts saved

---

*End of spec. Antigravity: begin with `PLAN.md`, then proceed phase by phase per Section 0.*
