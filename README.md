# ⚡ Somnath Jamadar — Full-Stack & Backend Engineering Portfolio

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.11-FF0055?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.19-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![SQLite](https://img.shields.io/badge/SQLite-3-003B57?style=for-the-badge&logo=sqlite&logoColor=white)](https://www.sqlite.org/)
[![Spring Boot Focus](https://img.shields.io/badge/Focus-Java_%26_Spring_Boot-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)](https://spring.io/)

A state-of-the-art, high-performance developer portfolio and interactive software engineering showcase built for **Somnath Jamadar** (Full-Stack & Backend Engineer | Java & Spring Boot Specialist).

The application features a sleek dark cyberpunk/glassmorphism UI with real-time REST API endpoints, SQLite persistent storage, an embedded interactive terminal CLI, system architecture visualizers, dynamic project showcases, hackathon proofs, and a live message management hub.

---

## 🌟 Key Highlights & Features

### 🖥️ 1. Interactive Developer Terminal (`CLI`)
- Full Unix-style interactive command line in the browser with command history, autocomplete hints, and audio/visual responsiveness.
- Commands supported: `help`, `skills`, `projects`, `contact`, `exp`, `edu`, `clear`, `stats`, `whoami`, `curl`, `sudo`, `theme`, and more.

### 📐 2. Interactive System Architecture Visualizer
- Visual breakdown of distributed architectures for enterprise backend applications:
  - **Multi-Vendor E-Commerce**: Microservices, Redis distributed locks, Razorpay webhooks, and finite state machine checkout.
  - **Hospital Slot & EHR Management**: Relational slot locking, Quartz cron reminders, Spring AOP audit trails.
  - **Fintech Digital Wallet**: Double-entry ledger accounting, optimistic locking (`@Version`), ACID transactions, and fraud engine.
  - **AI Talent Matching Engine**: Spring Boot orchestrator with async worker queues (`@Async`), Redis semantic cache, and Gemini/OpenAI microservice.

### 🎨 3. Cyberpunk Dark & Glassmorphic UI
- Built with custom Tailwind CSS palettes, smooth Framer Motion entrance & scroll animations, custom particle canvas background, and glowing cyan/purple/emerald glass card aesthetics.
- 100% mobile-responsive layout across all desktop, tablet, and smartphone screen sizes.

### 🗄️ 4. Full-Stack Architecture with SQLite & Live Fallback
- Standalone Express.js backend with automated SQLite schema generation and database seeding.
- Frontend includes built-in offline/fallback dataset in `resumeData.js`, guaranteeing seamless zero-downtime operation even if the backend is waking up or temporarily unavailable.

### 📬 5. Real-Time Contact Center & Live Message Admin Hub
- Working contact form that submits messages directly to the SQLite backend with client and server-side email validation.
- Live message viewer modal with status indicators, read/unread toggles, and deletion capabilities via RESTful API.

### 🏆 6. Verified Hackathons & Credentials
- Direct proof links for national hackathon accomplishments (MIT ADT Hackathon Top 7, VIT APEX 2.0 Top 50 out of 2300+ teams, MIT YOLO) and certifications (DSA in Java, IBM Chatbot Developer).

---

## 🏗️ Project Architecture & Directory Structure

```plaintext
Portfolio/
├── package.json               # Root scripts for running client & server concurrently
├── render.yaml                # Render Blueprint deployment configuration for backend
├── .gitignore                 # Git ignore rules for node_modules, build artifacts & DB files
│
├── client/                    # React 18 + Vite Frontend Application
│   ├── index.html             # HTML entry point with Google Fonts & SEO metadata
│   ├── package.json           # Frontend dependencies (Framer Motion, Tailwind, Lucide Icons)
│   ├── postcss.config.js      # PostCSS configuration for Tailwind
│   ├── tailwind.config.js     # Custom animations, color palettes, glassmorphism tokens
│   ├── vite.config.js         # Vite configuration with API proxy support
│   │
│   └── src/
│       ├── main.jsx           # React DOM root entry
│       ├── App.jsx            # Application orchestrator, modal controllers & navigation
│       ├── index.css          # Base styles, scrollbars, glowing badges & custom animations
│       │
│       ├── components/        # Modular UI Components
│       │   ├── Navbar.jsx                   # Sticky glass navbar with status indicator & mobile drawer
│       │   ├── Hero.jsx                     # Hero section with typing dynamic roles & quick actions
│       │   ├── AboutSection.jsx             # Bio, education preview, stats counters & highlights
│       │   ├── Skills.jsx                   # Categorized skill badges with proficiency meters & filter tabs
│       │   ├── ArchitectureVisualizer.jsx   # Interactive system architecture diagram modal
│       │   ├── Projects.jsx                 # Filterable project gallery with deep-dive modal
│       │   ├── ExperienceTimeline.jsx       # Interactive work experience & internship timeline
│       │   ├── HackathonsCertificates.jsx   # Hackathon finals and verified certification proofs
│       │   ├── InteractiveTerminal.jsx      # Functional browser CLI terminal simulator
│       │   ├── ContactSection.jsx           # Contact form with live submission & social links
│       │   ├── MessagesViewerModal.jsx      # Message hub modal for viewing submitted inquiries
│       │   ├── ParticleBackground.jsx       # Interactive Canvas particle background
│       │   └── Footer.jsx                   # Footer with quick links, live clock & back-to-top button
│       │
│       ├── data/
│       │   └── resumeData.js  # Offline dataset & static fallback data
│       │
│       └── services/
│           └── api.js         # Centralized Fetch API client with automatic fallback handling
│
└── server/                    # Node.js + Express.js + SQLite3 Backend
    ├── package.json           # Backend dependencies (express, sqlite3, cors, dotenv)
    ├── server.js              # Express app setup, CORS, middleware, health check & server listener
    │
    ├── db/
    │   ├── database.js        # SQLite connection pool, promisified query helpers & schema migration
    │   ├── seed.js            # Standalone database seeder script
    │   └── portfolio.sqlite   # SQLite file database (created automatically on startup)
    │
    └── routes/
        └── api.js             # REST API endpoints for profile, projects, skills, contacts & analytics
```

---

## 🛠️ Technology Stack

| Layer | Technologies & Tools |
|---|---|
| **Frontend UI** | React 18, Vite 5, Tailwind CSS 3.4, Framer Motion 11, Lucide React Icons |
| **Backend API** | Node.js, Express.js 4.19, CORS, Dotenv |
| **Database** | SQLite 3 (`sqlite3` driver) with auto-creation & auto-seeding |
| **Engineering Focus** | Java (Core & Advanced), Spring Boot, Spring Security (JWT), Hibernate/JPA, Microservices, Redis, MySQL, RESTful APIs |
| **Deployment** | Render (Backend API), Vercel / Netlify (Client Frontend), GitHub Actions |

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed on your development machine:
- **Node.js**: `v18.0.0` or higher ([Download Node.js](https://nodejs.org/))
- **npm**: `v9.0.0` or higher (comes with Node.js)
- **Git**: [Download Git](https://git-scm.com/)

---

### Step 1: Clone the Repository

```bash
git clone https://github.com/somnath-jamadar09/Somnath-Jamadar-Portfolio-.git
cd Somnath-Jamadar-Portfolio-
```

---

### Step 2: Install Dependencies

You can install all dependencies for both root, client, and server:

```bash
# Install root dependencies
npm install

# Install client dependencies
cd client
npm install

# Install server dependencies
cd ../server
npm install

# Return to root
cd ..
```

---

### Step 3: Configure Environment Variables

#### Backend (`server/.env`)
Create a `.env` file inside the `server/` directory:

```env
PORT=5000
NODE_ENV=development
```

#### Frontend (`client/.env`)
Create a `.env` file inside the `client/` directory (optional for local dev, needed for production):

```env
# Optional during local development (Vite proxies /api to http://localhost:5000 automatically)
# In production, set this to your deployed Render backend URL:
# VITE_API_URL=https://your-portfolio-api.onrender.com
```

---

### Step 4: Seed Database (Optional)

The SQLite database will automatically initialize its schema and seed default data on server launch. If you wish to manually re-seed the database at any time:

```bash
npm run seed
# or
cd server && node db/seed.js
```

---

### Step 5: Run the Application

You can run both the server and client concurrently using two terminal windows:

#### Terminal 1 — Start the Backend Server:
```bash
npm run dev:server
# Server will run at: http://localhost:5000
```

#### Terminal 2 — Start the Vite Frontend:
```bash
npm run dev:client
# Frontend will run at: http://localhost:5173
```

Open **[http://localhost:5173](http://localhost:5173)** in your browser.

---

## 📡 REST API Documentation

The backend exposes a full suite of clean JSON REST endpoints under the `/api` prefix:

| Method | Endpoint | Description | Sample Response / Payload |
|---|---|---|---|
| `GET` | `/api/health` | Service health check and database status | `{"status":"online","database":"SQLite 3 (Connected)"}` |
| `GET` | `/api/profile` | Somnath's profile, bio, headline & contact info | `{ success: true, data: { name, title, bio, ... } }` |
| `GET` | `/api/skills` | List of technical skills grouped by category | `{ success: true, data: [...], grouped: { ... } }` |
| `GET` | `/api/projects` | List of projects with tech stacks and architectures | `{ success: true, data: [...] }` |
| `GET` | `/api/experience` | Internship and work experience timeline data | `{ success: true, data: [...] }` |
| `GET` | `/api/education` | Academic qualifications, degrees & university info | `{ success: true, data: [...] }` |
| `GET` | `/api/achievements` | Hackathon achievements and verified certifications | `{ success: true, data: { achievements, certifications } }` |
| `GET` | `/api/stats` | Live visit count, message count, projects & GPA | `{ success: true, data: { totalVisits, totalMessages, ... } }` |
| `POST` | `/api/contact` | Submit a new contact message | **Body:** `{ "name": "...", "email": "...", "subject": "...", "message": "..." }` |
| `GET` | `/api/messages` | Fetch all submitted contact inquiries | `{ success: true, data: [...] }` |
| `PUT` | `/api/messages/:id/read` | Mark a contact message as read | `{ success: true, message: "Message marked as read" }` |
| `DELETE`| `/api/messages/:id` | Delete a contact message | `{ success: true, message: "Message deleted successfully" }` |
| `POST` | `/api/analytics/visit` | Track visitor page views and unique sessions | **Body:** `{ "page": "home" }` |

---

## 🚢 Deployment Guide

### Deploy Backend on [Render](https://render.com)
The project includes a ready-to-use [`render.yaml`](file:///c:/Users/jamad/Desktop/Portfolio/render.yaml) configuration:

1. Push this repository to your GitHub account.
2. Sign in to [Render](https://render.com/) and create a **New Web Service** (or use **Blueprints** with `render.yaml`).
3. Set the following settings:
   - **Root Directory**: `server`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Environment Variables**: `NODE_ENV=production`, `PORT=5000`

### Deploy Frontend on [Vercel](https://vercel.com) / [Netlify](https://netlify.com)

1. Connect your GitHub repository to Vercel or Netlify.
2. Configure settings:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `client`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Set Environment Variable:
   - `VITE_API_URL`: `https://your-render-backend-name.onrender.com` (your deployed backend URL without trailing slash)
4. Deploy!

---

## 👨‍💻 About the Author

**Somnath Jamadar**  
*Full-Stack & Backend Engineer | Java & Spring Boot Specialist*  
📍 Pune, Maharashtra, India  
🎓 Final-year Computer Engineering, SPPU (CGPA 8.00+)  

- 🌐 **GitHub**: [@somnath-jamadar09](https://github.com/somnath-jamadar09)
- 💼 **LinkedIn**: [somnath-jamadar](https://www.linkedin.com/in/somnath-jamadar)
- 📧 **Email**: [jamadarsomnath0930@gmail.com](mailto:jamadarsomnath0930@gmail.com)
- 📱 **Phone**: +91 9545737051

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE). Feel free to explore, fork, and adapt it for your own personal portfolio!
