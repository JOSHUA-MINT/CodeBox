 📦 CODEBOX

**CODEBOX** is a containerized, full-stack coding platform designed to simulate a competitive programming environment (similar to LeetCode). It features a modern, developer-focused dark UI, a Python-based execution engine, and a fully orchestrated Docker environment for seamless development and deployment.

*(Note: Add your screenshots to a `screenshots` folder in your repo)*

## 🚀 Tech Stack

### **Frontend**

* **Framework:** React (Vite)
* **Styling:** Tailwind CSS (Dark Mode Architecture)
* **Runtime:** Node.js (v20 Slim)
* **Features:** Split-pane coding interface, Real-time terminal output simulation, Interactive Dashboard.

### **Backend**

* **Framework:** Python (FastAPI / Uvicorn)
* **Logic:** Custom Code Execution Engine (`engine.py`)
* **Database:** PostgreSQL 15
* **Communication:** REST API

### **DevOps & Infrastructure**

* **Docker:** Full containerization of all services.
* **Docker Compose:** Orchestrates Frontend, Backend, and Database networking.
* **Hot Reloading:** Docker volumes configured for instant live-code updates without restarting containers.

---

## 📂 Project Structure

The project follows a clean, industry-standard monorepo structure:

```text
CODEBOX/
├── docker-compose.yml       # Orchestrates Frontend, Backend, and DB
├── backend/                 # Python API & Execution Engine
│   ├── Dockerfile           # Python 3.9 Slim Image
│   ├── main.py              # API Entry Point
│   ├── engine.py            # Logic for judging code submissions
│   └── requirements.txt     # Python Dependencies
│
└── frontend/                # React & Vite Application
    ├── Dockerfile           # Node 20 Slim Image
    ├── tailwind.config.js   # UI Styling Configuration
    ├── src/
    │   ├── pages/           # Dashboard, Problem View, Upload Form
    │   └── App.jsx          # Routing Logic
    └── package.json

```

---

## ✨ Key Features

### 1. **User Dashboard**

* Visual statistics tracking (Total Solved, Difficulty Breakdown).
* "Solved Problems" history table.
* "My Contributions" section for user-uploaded questions.

### 2. **Coding Environment**

* **Split-View Interface:** Problem description on the left, Code Editor on the right.
* **Terminal Output:** Simulates code execution results (Accepted, Wrong Answer, Runtime Error).
* **Difficulty Badges:** Color-coded indicators (Easy=Green, Medium=Yellow, Hard=Red).

### 3. **Problem Contribution System**

* Dedicated "Upload" page allowing users to contribute new challenges.
* Form support for Problem Title, Description, Constraints, and Test Cases.

---

## 🛠️ Getting Started

Follow these steps to run the application locally using Docker.

### **Prerequisites**

* Docker & Docker Compose installed on your machine.
* Git.

### **Installation**

1. **Clone the Repository**
```bash
git clone https://github.com/your-username/codebox.git
cd codebox

```


2. **Build and Run with Docker**
This single command will build the Python and Node images, set up the Database, and start the application.
```bash
docker-compose up --build

```


3. **Access the Application**
* **Frontend (UI):** [http://localhost:5173](https://www.google.com/search?q=http://localhost:5173)
* **Backend (API):** [http://localhost:8000](https://www.google.com/search?q=http://localhost:8000) (Docs at `/docs`)



---

## 🚧 Roadmap

* [x] **Docker Infrastructure Setup** (Completed)
* [x] **Frontend UI & Routing** (Completed)
* [ ] **Real-time Code Execution:** Connect `engine.py` to Docker API to run user code safely.
* [ ] **Authentication:** Implement JWT-based User Login/Signup.
* [ ] **Database Integration:** Connect React frontend to PostgreSQL for persistent problem storage.

---

## 🤝 Contributing

Contributions are welcome! Please open an issue or submit a pull request if you'd like to improve the code execution engine or add new UI features.

---
Joshua
