# Dockerized Blogging Backend

## 📌 Project Description

This project is a **Dockerized backend service for a blogging platform**, designed to be scalable, secure, and easy to deploy across environments. The backend exposes RESTful APIs to handle core blogging functionalities such as user authentication, post creation, editing, deletion, and data persistence.

The entire backend stack is containerized using **Docker**, ensuring consistent behavior across development, testing, and production. Services like the **Node.js API server** and **MongoDB database** run in isolated containers and communicate through Docker networking. This setup eliminates environment-specific issues and simplifies onboarding and deployment.

The project follows backend best practices including modular architecture, environment-based configuration, and secure database authentication. It is well-suited for learning and demonstrating real-world backend deployment workflows using Docker.

---

## 🛠 Tech Stack

* **Backend Runtime:** Node.js
* **Framework:** Express.js
* **Database:** MongoDB
* **Cache / Session Store:** Redis
* **Session Management:** express-session with Redis store
* **Reverse Proxy:** Nginx
* **Containerization:** Docker & Docker Compose
* **Authentication:** Session-based authentication (Redis-backed)
* **Environment Management:** `.env` files

---

## 📂 Project Structure

```
blog-backend/
│
├── .nginx/                     # Nginx-related configuration templates
├── config/                     # App & database configuration files
├── controllers/                # Business logic for routes
├── middlewares/                # Custom Express middlewares (auth, validation, etc.)
├── models/                     # Database models / schemas
├── nginx/                      # Nginx config used in Docker (reverse proxy)
├── node_modules/               # Installed dependencies (ignored in production builds)
├── routes/                     # API route definitions
│
├── .dockerignore               # Files ignored by Docker build
├── .env.development            # Environment variables for development
├── .env.production             # Environment variables for production
├── .gitignore                  # Git ignored files
│
├── docker-compose.yml           # Base Docker Compose configuration
├── docker-compose.dev.yaml     # Docker Compose overrides for development
├── docker-compose.prod.yaml    # Docker Compose overrides for production
├── docker-compose.backup.yaml  # Backup / experimental compose config
│
├── Dockerfile                  # Docker image definition for Node.js app
├── index.js                    # Application entry point
├── package.json                # Project metadata & dependencies
├── package-lock.json           # Dependency lock file
└── README.md                   # Project documentation
```

---

## 🚀 Features

* Session-based authentication using **Express Session + Redis**
* Secure and scalable session storage (no in-memory sessions)
* Create, read, update, and delete blog posts
* MongoDB integration for persistent data storage
* Redis used for fast session lookup and performance optimization
* Dockerized multi-service architecture (Node + MongoDB + Redis + Nginx)
* Environment-specific configs for development and production
* Reverse proxy setup using Nginx

---

## 🐳 Docker Setup

### Services

* **node-app**: Express.js backend server
* **mongo**: MongoDB database with authentication enabled
* **redis**: Redis server for session storage
* **nginx**: Reverse proxy to route external traffic to the Node.js app

### Architecture Overview

```
Client
  ↓
Nginx (Reverse Proxy)
  ↓
Node.js (Express API)
  ↓
MongoDB (Persistent Data)
  ↓
Redis (Session Store)
```

### docker-compose Files

* `docker-compose.yml` – Base configuration
* `docker-compose.dev.yaml` – Development overrides
* `docker-compose.prod.yaml` – Production overrides
* `docker-compose.backup.yaml` – Backup / experimental setup

---

## ▶️ How to Run Locally

### Prerequisites

* Docker
* Docker Compose

### Steps

```bash
git clone <repository-url>
cd blog-backend
docker-compose -f docker-compose.yaml -f docker-compose.dev.yaml up --build
```

The backend server will start and connect automatically to the MongoDB container.

---

## 🔐 Environment Variables

Example `.env.development` / `.env.production` file:

```
PORT=5000

# MongoDB
MONGO_URI=mongodb://root:root@mongo:27017/blogdb?authSource=admin

# Redis
REDIS_HOST=redis
REDIS_PORT=6379

# Session
SESSION_SECRET=super_secret_key
SESSION_NAME=blog.sid
```
---


## 🌱 Future Improvements

* Role-based access control (Admin/User)
* Pagination and search for blog posts
* Redis caching layer
* Rate limiting & request validation
* CI/CD pipeline integration

---

## 📖 Learning Outcomes

* Practical experience with Docker & Docker Compose
* Understanding service-to-service communication
* Secure MongoDB authentication in containers
* Backend deployment-ready architecture

---

## 👤 Author

**Dhruv Saini**
B.Tech CSE (AI & ML)
GitHub: [https://github.com/iamdhruvsaini](https://github.com/iamdhruvsaini)

---

⭐ If you find this project useful, consider starring the repository!
