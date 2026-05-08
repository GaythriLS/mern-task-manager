# MERN Personal Task Manager

A full-stack task management application built with MongoDB, Express.js, React.js, and Node.js. Users can register, log in, and manage their personal tasks with full CRUD functionality.

---

## Tech Stack

- **Frontend** — React.js, React Router, Axios
- **Backend** — Node.js, Express.js
- **Database** — MongoDB with Mongoose
- **Auth** — JWT + bcryptjs

---

## Features

- User registration and login with JWT authentication
- Create, view, edit, and delete tasks
- Set task priority (low, medium, high)
- Track task status (pending, in progress, completed)
- Filter tasks by status
- Dashboard with task statistics
- Protected routes — only logged in users can access tasks

---

## Project Structure

```
mern-task-manager/
├── client/                  — React frontend
│   └── src/
│       ├── components/      — TaskCard, TaskForm
│       ├── context/         — AuthContext
│       ├── pages/           — Login, Register, Dashboard
│       ├── App.js
│       └── index.js
├── server/                  — Express backend
│   ├── controllers/         — authController, taskController
│   ├── middleware/          — auth middleware
│   ├── models/              — User, Task schemas
│   ├── routes/              — authRoutes, taskRoutes
│   ├── config/              — db.js
│   └── app.js
└── README.md
```

---

## How to Run

**1. Setup server:**
```bash
cd server
npm install
copy .env.example .env
npm run dev
```

**2. Setup client (new terminal):**
```bash
cd client
npm install
npm start
```

Backend runs at `http://localhost:5000`
Frontend runs at `http://localhost:3000`

---

## API Endpoints

**Auth**
- POST `/api/auth/register` — register user
- POST `/api/auth/login` — login user
- GET `/api/auth/me` — get current user

**Tasks** (all protected)
- GET `/api/tasks` — get all tasks
- POST `/api/tasks` — create task
- PUT `/api/tasks/:id` — update task
- DELETE `/api/tasks/:id` — delete task
