# Employee Management System (MERN Stack)

Assignment 4 — Full Stack Employee Management System built with MongoDB, Express.js, React, and Node.js, following the MVC (Model-View-Controller) architecture in the backend.

## Project Structure

```
mern-employee-management/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── models/
│   │   └── Employee.js        # MODEL - Mongoose schema
│   ├── controllers/
│   │   └── employeeController.js  # CONTROLLER - business logic
│   ├── routes/
│   │   └── employeeRoutes.js  # API routes
│   ├── server.js              # App entry point
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── api/
    │   │   └── employeeApi.js     # Axios calls to backend
    │   ├── components/
    │   │   ├── EmployeeForm.js    # VIEW - add/edit form
    │   │   └── EmployeeList.js    # VIEW - employee table
    │   ├── App.js                 # Main component (glue logic)
    │   ├── App.css
    │   ├── index.js
    │   └── index.css
    └── package.json
```

**MVC mapping (backend):**
- **Model** → `models/Employee.js` (Mongoose schema + validation)
- **View** → the React frontend consumes the JSON API (in a MERN app the "View" lives in the frontend, not the backend)
- **Controller** → `controllers/employeeController.js` (handles requests, talks to the Model, sends responses)

## Prerequisites

- [Node.js](https://nodejs.org/) (v16+ recommended)
- [MongoDB](https://www.mongodb.com/try/download/community) installed and running locally, OR a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster

## Setup & Run

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` if needed (default assumes a local MongoDB on port 27017):

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/employeeManagementDB
```

If you're using MongoDB Atlas instead, replace `MONGO_URI` with your Atlas connection string.

Start the backend:

```bash
npm start
```

You should see:
```
Server running on port 5000
MongoDB Connected: ...
```

### 2. Frontend

Open a **new terminal**:

```bash
cd frontend
npm install
npm start
```

This opens the app at `http://localhost:3000`, which talks to the backend at `http://localhost:5000`.

## Features

- Create employee records (Name, Email, Mobile Number, Employee ID, Designation, Age)
- View all employee records in a table
- Edit existing employee records
- Delete employee records
- Server-side validation (required fields, valid email format, 10-digit mobile number, age range, duplicate email/Employee ID checks)
- Success/error alerts on the frontend

## API Endpoints

| Method | Endpoint              | Description             |
|--------|-----------------------|--------------------------|
| POST   | `/api/employees`      | Create a new employee    |
| GET    | `/api/employees`      | Get all employees        |
| GET    | `/api/employees/:id`  | Get one employee by ID   |
| PUT    | `/api/employees/:id`  | Update an employee       |
| DELETE | `/api/employees/:id`  | Delete an employee       |

## Testing the API directly (optional)

```bash
curl -X POST http://localhost:5000/api/employees \
  -H "Content-Type: application/json" \
  -d '{"name":"Anu Sharma","email":"anu@example.com","mobileNumber":"9876543210","employeeId":"EMP1001","designation":"Software Engineer","age":22}'
```
