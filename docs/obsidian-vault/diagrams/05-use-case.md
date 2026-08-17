---
tags: [diagram, use-case]
---
# Use Case Diagram

Documents user role interactions (Admin, Manager, Customer) and system controls.

## Related Entities & Modules
- [[User]]
- [[Vehicle-CRUD]]
- [[Rental-Workflow]]
- [[Dashboards]]

```mermaid
graph TB
    subgraph Admin["🔑 Admin"]
        A1["Manage Users"]
        A2["Manage All Vehicles"]
        A3["Approve/Reject Requests"]
        A4["View Admin Dashboard"]
        A5["Manage Categories"]
        A6["View All Requests"]
    end

    subgraph Manager["🔧 Vehicle Manager"]
        M1["Manage Own Vehicles"]
        M2["Upload Vehicle Images"]
        M3["View Fleet Requests"]
        M4["View Manager Dashboard"]
    end

    subgraph Customer["👤 Customer"]
        C1["Register / Login"]
        C2["Browse/Search Vehicles"]
        C3["Submit Rental Request"]
        C4["View Own Requests"]
        C5["View Customer Dashboard"]
    end

    subgraph System["⚙️ System"]
        S1["Authenticate via JWT"]
        S2["Enforce Role Permissions"]
        S3["Check Date Overlaps"]
        S4["Validate Input"]
    end

    A1 --> S2
    A3 --> S3
    C3 --> S3
    C3 --> S4
    C1 --> S1
```
