---
tags: [diagram, frontend]
---
# React Component Hierarchy

Tree structure of the React frontend application.

## Related Frontend Components
- [[Pages]]
- [[Components]]
- [[Routing]]

```mermaid
graph TD
    App["App"]
    App --> BrowserRouter
    BrowserRouter --> AuthProvider
    AuthProvider --> Navbar
    AuthProvider --> AppRoutes

    AppRoutes --> PublicRoutes["Public Routes"]
    AppRoutes --> ProtectedRoutes["Protected Routes"]

    PublicRoutes --> Home
    PublicRoutes --> Login
    PublicRoutes --> Register
    PublicRoutes --> VehicleList
    PublicRoutes --> VehicleDetail
    PublicRoutes --> NotFound

    Home --> VehicleCard1["VehicleCard (featured)"]

    VehicleList --> SearchBar["Search / Filters"]
    VehicleList --> VehicleCard2["VehicleCard (grid)"]
    VehicleList --> Pagination1["Pagination"]

    VehicleDetail --> SpecGrid["Specs Grid"]
    VehicleDetail --> RentalForm["Rental Request Form"]

    ProtectedRoutes --> DashboardLayout
    DashboardLayout --> Sidebar
    DashboardLayout --> Outlet["Outlet (pages)"]

    Outlet --> AdminOverview["admin/Overview"]
    Outlet --> AdminUsers["admin/Users"]
    Outlet --> AdminVehicles["admin/Vehicles"]
    Outlet --> AdminRequests["admin/Requests"]
    Outlet --> ManagerOverview["manager/Overview"]
    Outlet --> ManagerVehicles["manager/MyVehicles"]
    Outlet --> ManagerRequests["manager/Requests"]
    Outlet --> CustomerOverview["customer/Overview"]
    Outlet --> CustomerRequests["customer/MyRequests"]

    AdminOverview --> StatCard
    AdminOverview --> DataTable["Data Table"]
    AdminUsers --> DataTable2["Data Table + Modal"]
    AdminRequests --> StatusBadge

    StatCard --> |"Reusable"| ManagerOverview
    StatCard --> |"Reusable"| CustomerOverview
```
