# PrimeTrade Backend Assignment

A scalable REST API with Authentication & Role-Based Access Control, built with Node.js, Express, and MongoDB.

---

## 🚀 Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcryptjs
- **Validation:** express-validator
- **API Docs:** Swagger UI
- **Frontend:** React.js, Axios, React Router DOM

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js v18+
- npm
- MongoDB Atlas account

### 1. Clone the repository
```bash
git clone https://github.com/your-username/primetrade-assignment.git
cd primetrade-assignment
```

### 2. Setup Backend
```bash
cd backend
npm install
```

### 3. Create `.env` file in `/backend`
```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/primetrade?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
```

### 4. Start Backend
```bash
npm run dev
```

### 5. Setup Frontend
```bash
cd ../frontend
npm install
npm start
```

---

## 🌐 API Endpoints

### Auth Routes
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | /api/v1/auth/register | Register new user | ❌ |
| POST | /api/v1/auth/login | Login user | ❌ |

### Task Routes
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | /api/v1/tasks | Create task | ✅ |
| GET | /api/v1/tasks | Get all tasks | ✅ |
| GET | /api/v1/tasks/:id | Get task by ID | ✅ |
| PUT | /api/v1/tasks/:id | Update task | ✅ |
| DELETE | /api/v1/tasks/:id | Delete task | ✅ |

---

## 📁 Project Structure

```
primetrade-assignment/
├── backend/
│   ├── src/
│   │   ├── config/        # DB & Swagger config
│   │   ├── controllers/   # Route handlers
│   │   ├── middleware/    # Auth & Role middleware
│   │   ├── models/        # Mongoose models
│   │   ├── routes/        # API routes
│   │   └── validators/    # Input validation
│   ├── app.js
│   └── server.js
└── frontend/
    └── src/
        ├── pages/         # Login, Register, Dashboard
        └── services/      # Axios API config
```

---

## 🔐 Security Features

- Password hashing with **bcryptjs**
- **JWT** authentication on protected routes
- **Role-based access** control (user/admin)
- Input **validation & sanitization** with express-validator
- Passwords never returned in API responses (`select: false`)

---

## 📖 API Documentation

Swagger UI available at:
```
http://localhost:5000/api-docs
```

---

## 📈 Scalability Note

This project is structured to scale efficiently:

- **Modular Architecture** — Controllers, routes, middleware, and models are fully separated, making it easy to add new modules without touching existing code.

- **Horizontal Scaling** — The stateless JWT authentication allows multiple server instances to run behind a load balancer (e.g., Nginx) without session conflicts.

- **Redis Caching** — Frequently accessed data (e.g., user tasks) can be cached using Redis to reduce database load and improve response times.

- **Microservices Ready** — Auth and Tasks are already separated into their own routes/controllers, making it straightforward to split them into independent microservices in the future.

- **Rate Limiting** — `express-rate-limit` can be added to prevent API abuse and DDoS attacks.

- **Docker Deployment** — The project can be containerized using Docker and orchestrated with Docker Compose for consistent environments across development and production.

- **API Versioning** — All routes use `/api/v1/` prefix, allowing future versions (`/api/v2/`) without breaking existing clients.