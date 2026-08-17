---
tags: [frontend]
---
# Routing

React Router v6 configuration with nested routes and role guards.

## Route Structure

```
/                          → Home (public)
/login                     → Login
/register                  → Register
/vehicles                  → VehicleList (public)
/vehicles/:id              → VehicleDetail (public)
/dashboard/admin           → DashboardLayout + AdminOverview
/dashboard/admin/users     → AdminUsers
/dashboard/admin/vehicles  → AdminVehicles
/dashboard/admin/requests  → AdminRequests
/dashboard/manager         → DashboardLayout + ManagerOverview
/dashboard/manager/vehicles → ManagerVehicles
/dashboard/manager/requests → ManagerRequests
/dashboard/customer        → DashboardLayout + CustomerOverview
/dashboard/customer/requests → CustomerRequests
/dashboard/customer/browse  → CustomerBrowse
*                          → NotFound (404)
```

## Protection

- **ProtectedRoute** wraps dashboard routes
- Checks `isAuthenticated` (token exists)
- Checks `user.role` against allowed `roles` prop
- Redirects to `/login` if unauthenticated
- Shows 403 page if wrong role

## Related

- [[Pages]]
- [[Components]] — ProtectedRoute, Navbar, Sidebar
- [[Authentication]] — AuthContext

## Related Diagrams

- [[10-auth-flow]]
