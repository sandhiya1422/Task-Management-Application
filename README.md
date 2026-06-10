# 📋 TaskFlow – Full-Stack Task Management App

A complete MERN stack task manager with JWT authentication, CRUD operations, Kanban board, and responsive design.

---

## 🏗️ Project Structure

```
taskmanager/
├── backend/          ← Node.js + Express + MongoDB API
│   ├── config/       ← Database connection
│   ├── middleware/   ← JWT auth middleware
│   ├── models/       ← Mongoose schemas (User, Task)
│   ├── routes/       ← REST API routes
│   ├── .env.example  ← Environment variables template
│   └── server.js     ← Entry point
│
└── frontend/         ← React.js SPA
    ├── public/
    └── src/
        ├── components/   ← TaskCard, TaskModal, StatsBar, PrivateRoute
        ├── context/      ← AuthContext (global auth state)
        ├── hooks/        ← useTasks (API calls)
        ├── pages/        ← AuthPage, Dashboard
        ├── App.js        ← Router + Provider setup
        └── App.css       ← Full stylesheet
```

---

## ⚙️ Prerequisites

- **Node.js** v18+ → https://nodejs.org
- **MongoDB** (local or Atlas) → https://www.mongodb.com/atlas
- **VS Code** with extensions: ESLint, Prettier (optional but recommended)

---

## 🚀 Setup & Run

### 1. Backend Setup

```bash
cd taskmanager/backend
npm install
cp .env.example .env
```

Edit `.env` and set your values:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=change_this_to_a_long_random_string
JWT_EXPIRE=7d
```

Start the backend:
```bash
npm run dev    # development (auto-restart)
npm start      # production
```

Backend runs at → http://localhost:5000

### 2. Frontend Setup

```bash
cd taskmanager/frontend
npm install
npm start
```

Frontend runs at → http://localhost:3000

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login, returns JWT |
| GET  | /api/auth/me | Get current user (protected) |

### Tasks (all protected with Bearer token)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | /api/tasks | Get all tasks (supports ?status, ?priority, ?search, ?sort) |
| POST   | /api/tasks | Create task |
| GET    | /api/tasks/:id | Get single task |
| PUT    | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |

---

## ✨ Features

- 🔐 JWT authentication (register/login/logout)
- ✅ Create, read, update, delete tasks
- 📊 Stats dashboard (total, todo, in-progress, completed)
- 📈 Completion progress bar
- 🔍 Search, filter by status/priority, sort
- ⊞ Kanban board view + ☰ List view
- 🎨 Priority labels (High/Medium/Low)
- 📅 Due dates with overdue warnings
- 🏷️ Tags on tasks
- 📱 Fully responsive (mobile-first)
- 🍞 Toast notifications for all actions

---

## 🔧 VS Code Tips

- Install **Thunder Client** extension to test API endpoints directly in VS Code
- Use the integrated terminal: `Ctrl+`` ` to split into two terminals (one for backend, one for frontend)
- Install **MongoDB for VS Code** to browse your database visually
