# 📝 DevOps Notes App

A full-stack Notes application built with **React** + **Node.js/Express**, containerized with **Docker**, and automated with **GitHub Actions** CI/CD.

![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=github-actions&logoColor=white)

---

## 🏗️ Architecture

```
DevOps Notes App/
├── frontend/          # React + Vite (port 3000)
│   ├── src/
│   ├── Dockerfile     # Multi-stage: Node build → Nginx serve
│   └── nginx.conf     # SPA routing + API proxy
├── backend/           # Node.js + Express (port 5000)
│   ├── routes/
│   ├── middleware/
│   ├── Dockerfile     # Node.js Alpine
│   └── server.js
├── docker-compose.yml # Multi-container orchestration
└── .github/workflows/ # CI/CD pipeline
```

## ✨ Features

- 🔐 **User Authentication** — Register & login with JWT tokens
- 📝 **Create Notes** — Rich note creation with color coding
- ✏️ **Edit Notes** — Update title, content, and color
- 🗑️ **Delete Notes** — Remove notes with confirmation
- 🔍 **Search Notes** — Real-time search across titles and content
- 🎨 **Premium UI** — Glassmorphism dark-mode design with animations

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js 18+
- npm

### 1. Clone the repo
```bash
git clone https://github.com/yourusername/devops-notes-app.git
cd devops-notes-app
```

### 2. Start the Backend
```bash
cd backend
npm install
npm run dev
```
Backend runs at: `http://localhost:5000`

### 3. Start the Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at: `http://localhost:3000`

---

## 🐳 Docker

### Build & Run with Docker Compose
```bash
# Build and start all services
docker-compose up --build

# Run in detached mode
docker-compose up --build -d

# Stop all services
docker-compose down
```

Access the app at: `http://localhost:3000`

### Build Individual Images
```bash
# Build backend image
docker build -t notes-backend ./backend

# Build frontend image
docker build -t notes-frontend ./frontend
```

### Run Individual Containers
```bash
# Run backend
docker run -d -p 5000:5000 --name notes-backend notes-backend

# Run frontend
docker run -d -p 3000:80 --name notes-frontend notes-frontend
```

---

## 📦 Docker Hub

### Push Images
```bash
# Tag images
docker tag notes-backend yourusername/notes-backend:latest
docker tag notes-frontend yourusername/notes-frontend:latest

# Push to Docker Hub
docker push yourusername/notes-backend:latest
docker push yourusername/notes-frontend:latest
```

### Pull & Run from Docker Hub
```bash
# Pull images
docker pull yourusername/notes-backend:latest
docker pull yourusername/notes-frontend:latest

# Run with docker-compose
docker-compose up -d
```

---

## ⚙️ GitHub Actions CI/CD

The pipeline automatically runs on every push to `main`:

1. **🧪 Test Backend** — Install deps, verify server starts
2. **🧪 Test Frontend** — Install deps, build production bundle
3. **🐳 Build & Push** — Build Docker images and push to Docker Hub

### Setup Required Secrets

Go to your repo → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**:

| Secret | Description |
|--------|-------------|
| `DOCKERHUB_USERNAME` | Your Docker Hub username |
| `DOCKERHUB_TOKEN` | Docker Hub access token ([create here](https://hub.docker.com/settings/security)) |

---

## 🛠️ Tech Stack

| Component | Technology |
|-----------|-----------|
| Frontend | React 18 + Vite |
| Styling | Vanilla CSS (Glassmorphism) |
| Backend | Node.js + Express |
| Database | SQLite (sql.js) |
| Auth | JWT + bcrypt |
| Containers | Docker + Docker Compose |
| CI/CD | GitHub Actions |
| Web Server | Nginx (production) |

---

## 📖 What You'll Learn

- ✅ Dockerize a React frontend with multi-stage builds
- ✅ Dockerize a Node.js backend API
- ✅ Use Docker Compose for multi-container apps
- ✅ Push/Pull images from Docker Hub
- ✅ Set up GitHub Actions CI/CD pipeline
- ✅ Configure Nginx as a reverse proxy
- ✅ Use Docker volumes for data persistence
- ✅ Container health checks and networking

---

## 📄 License

MIT License — feel free to use this for learning and projects!
