# Health Center Backend

Complete backend API for health center management with full CRUD, JWT auth, role-based authorization.

## Setup

1. Copy `.env.example` to `.env` and fill:
   ```
   MONGO_URI=mongodb://localhost:27017/healthcenter
   JWT_SECRET=your_jwt_secret_key_here_make_it_long_and_secure
   ```
2. Install MongoDB locally or use MongoDB Atlas.
3. `npm run dev`

## Endpoints

- **Auth:** POST /api/auth/register, /api/auth/login (public)
- **Doctors:** /api/doctors (CRUD)
- **Patients:** /api/patients (CRUD, doctor/admin)
- **Appointments:** /api/appointments (CRUD)
- **Inventory:** /api/inventory (CRUD, admin)
- **Finance:** /api/finance (CRUD, admin)
- **Dashboard:** GET /api/dashboard (stats)
- **Staff:** /api/staff (CRUD, admin) *NEW*
- **Departments:** /api/departments (CRUD, admin) *NEW*
- **Bills:** /api/bills (CRUD, doctor+) *NEW*

**Auth Header:** `Authorization: Bearer <token>`

## Test (Postman/cURL)

1. Register admin:
```
curl -X POST http://localhost:5000/api/auth/register \
-H "Content-Type: application/json" \
-d '{"name":"Admin","email":"admin@test.com","password":"123456","role":"admin"}'
```

2. Login, use token

Health check: `GET http://localhost:5000`

## Roles
- `admin`: Full access
- `doctor`: Patients/appointments/bills
- `patient`: Limited
- `staff`: View-only (extendable)

## Frontend Integration
```
baseURL: 'http://localhost:5000/api'
CORS enabled for localhost:5174 (Vite)
```

Enjoy your complete health center backend! 🚀 All features including staff/department/bills ready.
