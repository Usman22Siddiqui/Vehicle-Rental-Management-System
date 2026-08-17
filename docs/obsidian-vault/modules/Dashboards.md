---
tags: [frontend, backend, admin, manager, customer]
---
# Dashboards

Role-specific dashboard pages with real-time statistics from dedicated API endpoints.

## Admin Dashboard

- Total users, customers, managers
- Total vehicles
- Pending requests (awaiting review)
- Approved this month
- Recent requests table

## Manager Dashboard

- Own vehicle count
- Pending requests on own vehicles
- Approved requests count
- Total request count

## Customer Dashboard

- Active rentals (currently within date range)
- Total request count
- Pending requests
- Approved requests

## Related Entities

- [[User]]
- [[Vehicle]]
- [[RentalRequest]]

## Related API

- Dashboard routes: `GET /api/dashboard/{admin|manager|customer}`

## Frontend Components

- StatCard — animated stat display
- Data tables — sortable, role-scoped
- Sidebar — collapsible navigation
