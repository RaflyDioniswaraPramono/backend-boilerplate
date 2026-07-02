# 🚀 Node.js Clean Architecture Boilerplate

A robust, enterprise-grade boilerplate for building scalable RESTful APIs. This template is designed with **Clean Architecture** principles, separating concerns into Controllers, Use Cases, and Repositories, ensuring your codebase remains maintainable and testable as it grows.

## ✨ Brief Description

This boilerplate provides a solid foundation for your next Node.js project. It comes pre-configured with essential features such as Authentication (JWT + HttpOnly Cookies), Role-based Access Control (RBAC) foundation, robust input validation, and a centralized Global Error Handler. The database schema also includes built-in Audit Trails (`created_by`, `updated_by`, `deleted_by`) and Soft Delete capabilities.

## 🛠️ Tech Stack

This project leverages modern and highly efficient tools:

- **Runtime & Framework:** [Node.js](https://nodejs.org/) & [Express.js](https://expressjs.com/)
- **Language:** [TypeScript](https://www.typescriptlang.org/) (Strict mode)
- **Database & ORM:** [PostgreSQL](https://www.postgresql.org/) with [Drizzle ORM](https://orm.drizzle.team/)
- **Schema Validation:** [Valibot](https://valibot.dev/) (Lightweight & Type-safe)
- **Authentication:** [JSON Web Tokens (JWT)](https://jwt.io/) & [bcrypt](https://www.npmjs.com/package/bcrypt)

## 📌 Available Boilerplate APIs

This template includes a fully functional User, Role, and Authentication module out of the box.

### 🔐 Authentication (`/api/auth`)

- `POST /api/auth/signup` - Register a new user.
- `POST /api/auth/signin` - Authenticate user and set HttpOnly access token cookie.

### 👥 Users (`/api/users`)

- `GET /api/users` - Retrieve all active users (includes nested Role and Audit Trail data).
- `GET /api/users/:id` - Retrieve a specific user by ID.
- `PUT /api/users/:id` - Update user information.
- `DELETE /api/users/:id` - Soft delete a user.

### 🛡️ Roles (`/api/roles`)

- `GET /api/roles` - Retrieve all available roles.
- `GET /api/roles/:id` - Retrieve a specific role by ID.

## 🚦 Getting Started

Follow these steps to get the project up and running on your local machine:

**1. Clone the repository**
\`\`\`bash
git clone <your-repository-url>
cd <your-project-folder>
\`\`\`

**2. Install dependencies**
\`\`\`bash
npm install
\`\`\`

**3. Environment Variables**
Create a `.env` file in the root directory and configure your environment variables (Database URL, JWT Secret, etc.).
\`\`\`env
PORT=3000
NODE_ENV=development
DATABASE_URL=postgres://user:password@localhost:5432/your_db_name
JWT_SECRET=your_super_secret_key
\`\`\`

**4. Database Migration & Seeding**
Push the schema to your PostgreSQL database and run the seeder to populate initial Roles and an Admin user.
\`\`\`bash

# Generate and push schema (adjust based on your package.json scripts)

npm run db:push

# Seed initial data

npm run seed
\`\`\`

**5. Start the Server**
\`\`\`bash
npm run dev
\`\`\`
The server should now be running on `http://localhost:3000`.

---

_Created with ❤️ for rapid and solid backend development._
