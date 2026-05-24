# StudyVault - Study Material Sharing Platform

StudyVault is a modern, responsive web application built with React, Tailwind CSS (v4), Express, and MongoDB. It allows students to easily share, search, and view academic resources and course notes in a visually premium, dark-themed interface.

## How to Run the Project

### Prerequisites
1. Ensure **Node.js** (v18.x or above) is installed.
2. Ensure **MongoDB** is running locally (defaults to `mongodb://127.0.0.1:27017/notes-sharing`) or configure a custom URI in `backend/.env`.

---

### Step 1: Start the Backend Server
1. Open a terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install the backend dependencies:
   ```bash
   npm install
   ```
3. Start the Express API server:
   ```bash
   npm run dev
   ```
   The backend server will run at [http://localhost:5000](http://localhost:5000).

---

### Step 2: Start the Frontend Application
1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install the frontend dependencies:
   ```bash
   npm install
   ```
3. Start the Vite React development server:
   ```bash
   npm run dev
   ```
   The frontend application will be available at [http://localhost:5173](http://localhost:5173).
