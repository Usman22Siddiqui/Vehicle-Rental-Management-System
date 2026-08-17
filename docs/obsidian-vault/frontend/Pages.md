---
tags: [frontend]
---
# Pages

All page components organized by role.

## Public Pages

- **Home** — Hero section, featured vehicles, features showcase
- **Login** — Glassmorphism login form with demo credentials
- **Register** — Customer registration with inline validation
- **VehicleList** — Grid with search/filter/sort/pagination
- **VehicleDetail** — Full specs, image, rental request form
- **NotFound** — 404 page

## Admin Dashboard Pages

- **Overview** — Stats (users, vehicles, requests) + recent requests table
- **Users** — User management table with create/delete
- **Vehicles** — All vehicles table with create/edit/delete + image upload
- **Requests** — All requests with approve/reject actions

## Manager Dashboard Pages

- **Overview** — Fleet stats
- **MyVehicles** — Own vehicles CRUD
- **Requests** — Requests on own vehicles (read-only)

## Customer Dashboard Pages

- **Overview** — Rental stats
- **MyRequests** — Own request history with status tracking
- **Browse** — Vehicle browsing (reuses VehicleList)

## Related

- [[Components]] — Shared UI elements
- [[Routing]] — Route configuration
