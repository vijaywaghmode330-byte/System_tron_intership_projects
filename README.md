# 🚀 MERN Stack Projects — by Systemtron

A complete collection of 4 production-ready full-stack applications built with:

- **MongoDB** — Database
- **Express.js** — Backend API
- **React** — Frontend (via Vite)
- **Node.js** — Runtime
- **Tailwind CSS** — Styling

---

## 📦 Projects Overview

| Project | Port (Frontend) | Port (Backend) | Description |
|---|---|---|---|
| 🔢 Calculator | 5173 | 5000 | Scientific calculator with history |
| 🎬 Netflix Clone | 5174 | 5001 | Streaming UI with auth & movies |
| ✅ Todo App | 5175 | 5002 | Full-featured task manager |
| 🎮 Connect 4 | 5176 | 5003 | 2-player & AI game with leaderboard |

---

## ⚡ Prerequisites

Make sure you have installed:
- [Node.js](https://nodejs.org/) v18+
- [MongoDB](https://www.mongodb.com/) running locally on port 27017
- npm or yarn

---

## 🛠️ Setup & Run Each Project

### 1. 🔢 Calculator

```bash
# Backend
cd calculator/backend
cp .env.example .env
npm install
npm run dev

# Frontend (new terminal)
cd calculator/frontend
npm install
npm run dev
```
Visit: http://localhost:5173

---

### 2. 🎬 Netflix Clone

```bash
# Backend
cd netflix-clone/backend
cp .env.example .env
npm install
npm run dev

# Frontend (new terminal)
cd netflix-clone/frontend
npm install
npm run dev
```
Visit: http://localhost:5174

---

### 3. ✅ Todo App

```bash
# Backend
cd todo-app/backend
cp .env.example .env
npm install
npm run dev

# Frontend (new terminal)
cd todo-app/frontend
npm install
npm run dev
```
Visit: http://localhost:5175

---

### 4. 🎮 Connect 4

```bash
# Backend
cd connect4/backend
cp .env.example .env
npm install
npm run dev

# Frontend (new terminal)
cd connect4/frontend
npm install
npm run dev
```
Visit: http://localhost:5176

---

## 🗄️ MongoDB Setup

Start MongoDB locally:
```bash
mongod
```
Or use MongoDB Atlas — just update the `MONGO_URI` in each project's `.env` file.

---

## 🌟 Features

### 🔢 Calculator
- Full arithmetic operations (+, −, ×, ÷)
- Percentage & sign toggle
- Calculation history (saved to MongoDB)
- Retro neon cyberpunk UI
- Clear history

### 🎬 Netflix Clone
- Browse movies by genre
- Search functionality
- User authentication (register/login with JWT)
- My List / Watchlist
- Hero banner with featured content
- Auto-seeded movie database

### ✅ Todo App
- Create, edit, delete tasks
- Priority levels (High / Medium / Low)
- Categories (Work, Personal, Shopping, Health)
- Due dates
- Filter by status & category
- Statistics dashboard
- Progress tracking

### 🎮 Connect 4
- 2-Player local mode
- vs AI mode (strategic AI with win/block logic)
- Animated chip drop with physics
- Win detection with highlight
- Score tracking
- Global leaderboard (MongoDB)
- Custom player names

---

## 🏗️ Tech Stack

**Frontend**
- React 18
- Vite 5
- Tailwind CSS 3
- React Router DOM (Netflix)
- Axios

**Backend**
- Express.js 4
- Mongoose 8
- bcryptjs + JWT (Netflix)
- CORS
- dotenv

---

## 📁 Project Structure

```
mern-projects/
├── calculator/
│   ├── frontend/     # Vite + React + Tailwind
│   └── backend/      # Express + MongoDB
├── netflix-clone/
│   ├── frontend/
│   └── backend/
├── todo-app/
│   ├── frontend/
│   └── backend/
└── connect4/
    ├── frontend/
    └── backend/
```

---

Built with ❤️ using the MERN Stack
