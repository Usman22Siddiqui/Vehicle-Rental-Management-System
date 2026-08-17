---
tags: [index, overview]
---
# Map of Content — Vehicle Rental Management System

A navigable knowledge base documenting how every part of the AutoRent system connects.

## How the System Fits Together

AutoRent is a three-tier application: a React SPA communicates via REST API with an Express.js backend, which persists data through Sequelize to a SQLite/PostgreSQL database. Authentication is JWT-based with three roles (Admin, Manager, Customer), each having distinct permissions enforced at both the frontend routing and backend middleware layers. The rental workflow implements a state machine (pending → approved/rejected) with date overlap detection at both submission and approval time.

---

## Entities

- [[User]] — Stores all platform users with role-based permissions
- [[Vehicle]] — Represents rental vehicles with specs, pricing, and images
- [[Category]] — Vehicle categories for filtering (SUV, Sedan, etc.)
- [[RentalRequest]] — Tracks rental bookings through the approval lifecycle

## Modules

- [[Authentication]] — JWT-based login, registration, and session management
- [[Vehicle-CRUD]] — Create, Read, Update, Delete operations for vehicles
- [[Search-and-Filter]] — Keyword search, category/brand filtering, sorting, pagination
- [[File-Upload]] — Vehicle image upload with validation
- [[Rental-Workflow]] — Request submission, overlap checking, approval/rejection
- [[Dashboards]] — Role-specific statistics and overview pages

## API

- [[auth-routes]] — `/api/auth/*` endpoints
- [[vehicle-routes]] — `/api/vehicles/*` endpoints
- [[request-routes]] — `/api/requests/*` endpoints
- [[user-routes]] — `/api/users/*` endpoints
- [[category-routes]] — `/api/categories/*` endpoints

## Frontend

- [[Pages]] — All page components organized by role
- [[Components]] — Reusable UI components
- [[Routing]] — React Router configuration and guards

## Diagrams

- [[01-system-architecture]]
- [[02-client-server-architecture]]
- [[03-erd]]
- [[04-database-schema]]
- [[05-use-case]]
- [[06-activity-rental-lifecycle]]
- [[07-sequence-login]]
- [[08-sequence-rental-request]]
- [[09-crud-lifecycle]]
- [[10-auth-flow]]
- [[11-component-hierarchy]]
- [[12-folder-structure]]
- [[13-deployment]]
