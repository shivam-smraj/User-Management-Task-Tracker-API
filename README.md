<div align="center">
  <h1>🚀 User Management & Task Tracker API</h1>
  <p><strong>A fully functional RESTful API built for robust user management and task tracking.</strong></p>
  
  <p>
    <img src="https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white" alt="NodeJS" />
    <img src="https://img.shields.io/badge/Express.js-404D59?style=for-the-badge" alt="ExpressJS" />
    <img src="https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white" alt="PrismaORM" />
    <img src="https://img.shields.io/badge/SQLite-07405E?style=for-the-badge&logo=sqlite&logoColor=white" alt="SQLite" />
    <img src="https://img.shields.io/badge/Jest-C21325?style=for-the-badge&logo=jest&logoColor=white" alt="Jest" />
  </p>
</div>

<br />

## 🌟 Features

- **Authentication System**: Secure JSON Web Token (JWT) based authentication backed by `bcryptjs` for robust password hashing.
- **Role-Based Access Control (RBAC)**: Distinguishes between `USER` and `ADMIN` roles. Users manage their personal data and tasks, while Admins have elevated privileges to globally manage users and oversee all platform tasks.
- **Task Management Engine**: Full CRUD (Create, Read, Update, Delete) workflows tied seamlessly to database relations.
- **Strict Data Validation**: Input payloads are strongly validated and sanitized at the controller level using `Zod`.
- **Plug-and-play Database**: Powered by **SQLite** using the **Prisma ORM (v6)**, enabling instant local development without Docker or heavy SQL server installations.
- **Robust Error Handling**: Standardized and predictable API error responses capturing authentication, validation, and missing resource exceptions.

---

## 📂 Project Architecture

```plaintext
src/
  ├── controllers/      # Route transport layers & request validation
  ├── lib/              # Core configurations (e.g., Prisma Client singleton)
  ├── middlewares/      # Interceptors for authentication, roles, and errors
  ├── routes/           # Express router endpoints
  ├── services/         # Encapsulated application business logic
  ├── utils/            # Helper utilities (JWT generation/verification)
  └── server.js         # Main application entry point & pipeline execution
tests/
  ├── api/              # Supertest integration tests for live API endpoints
  └── unit/             # Isolated unit tests for utility functions
prisma/                 # Prisma Schema Definition (schema.prisma)
```

---

## 🛠️ Quick Start & Installation

### Prerequisites

Make sure you have **Node.js (v18+)** installed. The project relies on native Javascript, requiring no compilation build steps.

### 1. Clone & Install

```bash
npm install
```

### 2. Environment Configuration

Copy the sample environment file to configure your secrets and database path.

```bash
cp .env.example .env
```

Ensure `DATABASE_URL` is set to `"file:./dev.db"`. The application uses SQLite locally, avoiding external database dependencies.

### 3. Database Initialization

Synchronize the Prisma schema with your local SQLite database:

```bash
npx prisma db push
npx prisma generate
```

### 4. Running the Server

**Development Mode (Live Reloading):**

```bash
npm run dev
```

**Production/Standard Mode:**

```bash
npm start
```

The API runs on `http://localhost:3000` by default. Check `http://localhost:3000/health` for a quick status verification.

---

## 🧪 Testing

The repository ships with an automated test suite verifying both internal utilities and external API specifications using **Jest** and **Supertest**.

```bash
# Run isolated unit tests
npm run test:unit

# Run full HTTP Integration / E2E endpoint tests
npm run test:api
```

---

## 🌐 Sample E2E Workflow (Using cURL)

### 1️⃣ Register a New User

```bash
curl -X POST http://localhost:3000/auth/register \
-H "Content-Type: application/json" \
-d '{"email":"example@domain.com", "password":"securePassword123", "role":"USER"}'
```

### 2️⃣ Login (Authenticate)

```bash
curl -X POST http://localhost:3000/auth/login \
-H "Content-Type: application/json" \
-d '{"email":"example@domain.com", "password":"securePassword123"}'
```

*Note: Copy the `token` string returned in the JSON response.*

### 3️⃣ Create a Task (Authenticated)

```bash
curl -X POST http://localhost:3000/tasks \
-H "Authorization: Bearer YOUR_JWT_TOKEN_HERE" \
-H "Content-Type: application/json" \
-d '{"title":"Refactor backend", "description":"Complete the Indeed assignment API"}'
```

### 4️⃣ View Your Tasks

```bash
curl -X GET http://localhost:3000/tasks \
-H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```
