# 🚗 AutoRent — Vehicle Rental Management System

A full-stack Vehicle Rental Management System built with React, Node.js, Express, and SQLite/PostgreSQL. Features role-based access control (Admin, Manager, Customer), vehicle CRUD, rental request workflow, search/filter/pagination, file uploads, and beautiful dark-mode UI.

---

## ✨ Features

- **Authentication & Authorization**: JWT-based auth with role-based access control (Admin, Manager, Customer)
- **Vehicle Management**: Full CRUD with image upload, search, category/brand filtering, sorting, and pagination
- **Rental Request Workflow**: Submit → Pending → Approved/Rejected state machine with date overlap detection
- **Role-Based Dashboards**: Unique dashboard for each role with real-time stats
- **Responsive UI**: Premium dark-mode design with glassmorphism, gradients, and micro-animations
- **File Uploads**: Multer-based image upload with MIME validation and 5MB size limit
- **Data Seeding**: Pre-populated demo data with sample vehicles, categories, and users

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, React Router v6, Axios, Vanilla CSS (custom design system) |
| Backend | Node.js, Express.js |
| Database | SQLite (dev) / PostgreSQL (production) |
| ORM | Sequelize v6 |
| Auth | JWT (jsonwebtoken), bcrypt (bcryptjs) |
| File Uploads | Multer (disk storage) |
| Build Tool | Vite |

---

## 📦 Installation

### Prerequisites
- Node.js >= 18
- npm >= 9

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd vehicle-rental-system
   ```

2. **Install dependencies**
   ```bash
   # Install server dependencies
   cd server
   npm install

   # Install client dependencies
   cd ../client
   npm install
   ```

3. **Configure environment variables**
   ```bash
   # Copy the example env file
   cp .env.example server/.env
   ```

---

## 🔐 Environment Variables

| Variable | Description | Default |
|---|---|---|
| `PORT` | Server port | `5000` |
| `DATABASE_URL` | Database connection string | `sqlite:./database.sqlite` |
| `JWT_SECRET` | Secret key for JWT signing | (required) |
| `JWT_EXPIRES_IN` | Token expiration time | `24h` |
| `UPLOAD_DIR` | Directory for uploaded files | `uploads` |

For PostgreSQL:
```
DATABASE_URL=postgres://user:password@localhost:5432/vehicle_rental
```

---

## 📁 Folder Structure

```
vehicle-rental-system/
├── server/
│   ├── config/            # db.js (Sequelize instance)
│   ├── models/            # User, Vehicle, Category, RentalRequest + associations
│   ├── seeders/           # Demo data seeder
│   ├── routes/            # Express route definitions
│   ├── controllers/       # Request handlers
│   ├── middleware/        # auth, role, upload, error, validate
│   ├── utils/             # overlap-check, asyncHandler, response helpers
│   ├── uploads/           # Vehicle images (gitignored)
│   ├── app.js             # Express app setup
│   └── server.js          # Entry point
├── client/
│   └── src/
│       ├── components/    # VehicleCard, StatCard, Sidebar, Navbar, etc.
│       ├── pages/         # Home, Login, Register, admin/*, manager/*, customer/*
│       ├── hooks/         # useAuth, useDebounce
│       ├── services/      # api.js (axios), services.js
│       ├── context/       # AuthContext
│       └── routes/        # AppRoutes.jsx
├── docs/
│   ├── report/            # PROJECT_REPORT.md
│   ├── diagrams/          # Mermaid diagrams
│   └── obsidian-vault/    # Obsidian knowledge vault
├── README.md
├── .env.example
└── .gitignore
```

---

## 🚀 Running the Application

### Backend
```bash
cd server
npm start
# Server runs on http://localhost:5000
```

The server automatically:
- Creates/syncs the SQLite database
- Seeds demo data on first run

### Frontend
```bash
cd client
npm run dev
# Client runs on http://localhost:5173
```

---

## 📡 API Overview

| Method | Path | Auth | Role | Description |
|---|---|---|---|---|
| POST | `/api/auth/register` | No | — | Customer self-registration |
| POST | `/api/auth/login` | No | — | Login, returns JWT |
| GET | `/api/auth/me` | Yes | Any | Get current user |
| GET | `/api/vehicles` | No | — | List vehicles (search, filter, sort, paginate) |
| GET | `/api/vehicles/:id` | No | — | Get vehicle details |
| POST | `/api/vehicles` | Yes | Admin, Manager | Create vehicle |
| PUT | `/api/vehicles/:id` | Yes | Admin, Manager (own) | Update vehicle |
| DELETE | `/api/vehicles/:id` | Yes | Admin, Manager (own) | Delete vehicle |
| POST | `/api/vehicles/:id/image` | Yes | Admin, Manager | Upload vehicle image |
| GET | `/api/vehicles/brands` | No | — | Get unique brands |
| POST | `/api/requests` | Yes | Customer | Submit rental request |
| GET | `/api/requests` | Yes | Any (role-scoped) | List rental requests |
| PATCH | `/api/requests/:id/approve` | Yes | Admin | Approve request |
| PATCH | `/api/requests/:id/reject` | Yes | Admin | Reject request |
| GET | `/api/users` | Yes | Admin | List all users |
| POST | `/api/users` | Yes | Admin | Create user |
| PUT | `/api/users/:id` | Yes | Admin | Update user |
| DELETE | `/api/users/:id` | Yes | Admin | Delete user |
| GET | `/api/categories` | No | — | List categories |
| POST | `/api/categories` | Yes | Admin | Create category |
| GET | `/api/dashboard/admin` | Yes | Admin | Admin stats |
| GET | `/api/dashboard/manager` | Yes | Manager | Manager stats |
| GET | `/api/dashboard/customer` | Yes | Customer | Customer stats |

---

## 👤 Demo Accounts

| Role | Email | Password |
|---|---|---|
| Admin | admin@rental.com | Admin@123 |
| Manager | john@rental.com | Manager@123 |
| Manager | sarah@rental.com | Manager@123 |
| Customer | mike@rental.com | Customer@123 |

---

## 📸 Screenshots

Screenshots are available in `docs/screenshots/` directory.

---

## 🔮 Future Improvements

- **HttpOnly Cookies**: Replace localStorage token with secure HttpOnly cookies
- **Cloud Storage**: Migrate image uploads from disk to AWS S3 or Cloudinary
- **Payment Integration**: Add Stripe/PayPal for online payments
- **Refresh Tokens**: Implement token refresh mechanism
- **Rate Limiting**: Add express-rate-limit for API protection
- **Email Notifications**: Send emails on request approval/rejection
- **Real-time Updates**: WebSocket notifications for status changes
- **Unit & Integration Tests**: Jest + Supertest for backend, React Testing Library for frontend

---

## 👨‍💻 Author

Vehicle Rental Management System — Built as a full-stack demonstration project.
