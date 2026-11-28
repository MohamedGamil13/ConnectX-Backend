# Connect X — Backend Committee Portal

A full-stack learning management and progress-tracking portal built for the **Connect X Backend Committee** at Ain Shams University. Designed with a sleek, minimalist dark aesthetic and powered by the MERN stack (**MongoDB, Express.js, React, Node.js**).

---

## Key Features

### 1. Role-Based Access Control (RBAC)
- **Admins (Committee Heads):** Full control to create/unlock sessions, upload & approve content, import attendance sheets, grade task submissions, extend the roadmap, assign manual interactivity points, and view the full committee leaderboard.
- **Team Leads:** Elevated members who can upload session materials and interactive HTML explainers. All Team Lead uploads enter a `pending` state and automatically trigger a **Gmail notification** to the Admins for approval before becoming visible to members.
- **Members:** Access unlocked sessions, download approved materials, interact with sandboxed HTML lessons, submit `.zip` tasks, track personal progress on the backend roadmap, and view their own private score breakdown.

### 2. Extendable 3-Root Backend Roadmap
- Organized around three core engineering pillars:
  1. **Logic** (JS Basics, Node.js & Express, Authentication, Clean Architecture)
  2. **External Services & Systems** (REST APIs, Redis Caching, Message Queues, Docker)
  3. **Data** (SQL, MongoDB, Indexing, Aggregation)
- Dynamically highlights nodes covered from **Session 1** up to each member's highest attended session.
- Admins can add new nodes under any root at any time.

### 3. Sequential Sessions & Interactive Workspace
- **Sequential Locking:** Session `N` remains locked for members until an Admin unlocks it or opens Session `N-1`'s task.
- **3-Tab Session Detail Workspace:**
  - **Materials:** Download approved `.doc`, `.docx`, `.ppt`, `.pptx`, `.pdf`, and `.zip` resources.
  - **Interactive Explain:** Renders approved `.html` interactive lessons directly inside a sandboxed `<iframe>` with fullscreen toggle support.
  - **Session Task:** View task requirements and submit solutions strictly as `.zip` archives.

### 4. Attendance Importer & Scoring Engine
- **Attendance Sync:** Import attendance via `.xlsx`/`.csv` file uploads or direct **Google Sheets CSV export URLs**, automatically updating attendance scores and member roadmap progress.
- **Scoring & Privacy:**
  - `Total Score = Attendance Score + Tasks Score + Interactivity Score`
  - Admins award manual interactivity points using strict **`+5`**, **`+10`**, or **`+20`** increments.
  - Members see **only** their own score breakdown in the top bar; the full committee leaderboard is restricted exclusively to Admins.

---

## Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS, React Router, Axios, Lucide Icons
- **Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, Bcrypt
- **File Handling & Integrations:** Multer (multi-destination file validation), XLSX (Excel/CSV parser), Nodemailer (Gmail SMTP)

---

## Project Structure

```text
ConnectX-Backend/
├── client/                  # React + Vite frontend
│   ├── public/              # Static assets (connectx-logo.png)
│   └── src/
│       ├── components/      # DashboardLayout, ProtectedRoute
│       ├── context/         # AuthContext (JWT & RBAC state)
│       └── pages/           # Login, Roadmap, SessionsHub, SessionDetail, Upload, Admin pages
└── server/                  # Express + MongoDB backend
    ├── src/
    │   ├── config/          # Database, Multer, and Nodemailer configs
    │   ├── controllers/     # Auth, Roadmap, Sessions, Materials, Tasks, Attendance, Scores
    │   ├── middleware/      # JWT protect & role authorize guards
    │   ├── models/          # Mongoose schemas
    │   └── routes/          # REST API endpoints
    ├── uploads/             # Local storage for materials, html explainers, tasks, attendance
    ├── seed.js              # Database seeder script
    └── .env.example         # Environment variables template
Getting Started
Prerequisites
Node.js (v18+ recommended)

MongoDB (Local instance or MongoDB Atlas URI)

Gmail App Password (for Team Lead upload approval notifications)

1. Clone the Repository
Bash
git clone [https://github.com/MohamedGamil13/ConnectX-Backend.git](https://github.com/MohamedGamil13/ConnectX-Backend.git)
cd ConnectX-Backend
2. Configure & Run the Backend (/server)
Bash
cd server
cp .env.example .env
Update server/.env with your credentials:

Code snippet
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/connectx_backend
JWT_SECRET=your_jwt_secret_key
CLIENT_URL=http://localhost:5173
GMAIL_USER=your_gmail@gmail.com
GMAIL_APP_PASSWORD=your_16_char_app_password
Install dependencies, seed initial data, and start the server:

Bash
npm install
npm run seed
npm run dev
3. Run the Frontend (/client)
Open a new terminal window:

Bash
cd client
npm install
npm run dev
Visit http://localhost:5173 in your browser.

Default Seeded Accounts
After running npm run seed, you can log in with any of the seeded accounts (all share the password Password123!):

Admin: Check the console output of npm run seed for the exact seeded Admin, Team Lead, and Member email addresses.
