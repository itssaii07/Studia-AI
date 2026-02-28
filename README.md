# Studia-AI

Studia-AI is a comprehensive, AI-enhanced productivity and study platform built with a modern web stack. It integrates real-time collaboration, social networking, gamification, AI assistance via RAG (Retrieval-Augmented Generation), and Web3 credentials into a single ecosystem to help users manage their tasks, notes, sessions, and connections effectively.

## 🌟 Key Features

- **AI-Powered Assistant (StudiaAI & RAG):** Chat with your personal AI assistant that has contextual awareness of your Notes, Tasks, Events, and Study Rooms via Groq API and vector embeddings.
- **Notes & Document Management:** Rich-text and Markdown-like editing using Tiptap, plus OCR & PDF text extraction capabilities.
- **Interactive Study Rooms:** Join real-time study sessions powered by Socket.io, collaborate with peers, and track your study time.
- **Productivity Tracking:** Manage tasks with a drag-and-drop board (powered by React Beautiful DnD) and track your schedule with events.
- **Gamification & Leaderboards:** Earn badges and climb the leaderboards based on your productivity and time spent in study sessions.
- **Web3 Integration:** Showcase your achievements verifiably natively via Ethers.js.
- **Social System:** Add friends, participate in direct Peer-to-Peer messaging, and stay connected.
- **Mini-Games:** Integrated games (like Sudoku) to keep your brain refreshed between deep work sessions.

---

## 🛠️ Technology Stack

### Frontend (Client)
- **Framework:** React 18 & Vite
- **Routing:** React Router v7
- **State Management:** Zustand, React Query
- **Styling & UI:** Tailwind CSS, Framer Motion, Headless UI, Radix UI, Mantine
- **Editor:** Tiptap (Rich Text/Markdown)
- **Web3 & Real-Time:** Socket.io-client, Ethers.js

### Backend (Server)
- **Runtime:** Node.js & Express.js
- **Database:** MongoDB (via Mongoose)
- **AI Integration:** Groq SDK, LangChain (nomic embeddings & mixtral chat)
- **Real-Time:** Socket.io
- **Security:** Helmet, rate-limiting, express-mongo-sanitize, JWT authentication, Argon2 hashing.
- **File Processing:** Multer, Sharp (Image Optimization), Tesseract.js (OCR), PDF-parse 

---

## 📂 Project Structure

This repository is organized as a monorepo containing both the Client and Server codebases:

```
Studia-AI/
├── Client/                 # React + Vite Frontend application
│   ├── public/             # Static assets
│   ├── src/                # Front-end React Source code (Components, Pages, Stores)
│   └── package.json
├── Server/                 # Express.js Backend application
│   ├── Config/             # DB and Socket configurations
│   ├── Controller/         # Endpoint logic and handlers
│   ├── Middlewares/        # Security, Auth, and Error handling
│   ├── Model/              # Database Schemas (Mongoose)
│   ├── Routes/             # Express API Routes
│   ├── utils/              # Helper functions (including AI Groq integrations)
│   └── package.json
├── groq/                   # Comprehensive Documentation on the RAG architecture
└── package.json            # Root configuration for concurrent execution
```

---

## ⚙️ Prerequisites

Before you begin, ensure you have the following installed on your machine:
- **Node.js** (v18 or higher recommended)
- **MongoDB** (Local instance or MongoDB Atlas cluster)
- **NPM** (or Yarn/PNPM)
- **Groq API Key** (for StudiaAI RAG features)

---

## 🚀 Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd Studia-AI-main
   ```

2. **Install all dependencies natively:**
   The root `package.json` includes helper scripts to install everything at once.
   ```bash
   npm run install:all
   ```
   *(This will run `npm install` in the root, `/Client`, and `/Server` directories).*

3. **Set up Environment Variables:**

   Create a `.env` file in the **Server** directory (`Server/.env`):
   ```env
   PORT=3000
   NODE_ENV=development
   DATABASE_URL=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   GROQ_API_KEY=your_groq_api_key
   CORS_ORIGIN=http://localhost:5173
   # Add any other required keys (e.g., Cloudinary, Nodemailer, etc.)
   ```

   Create a `.env` file in the **Client** directory (`Client/.env`) if needed (generally for Vite):
   ```env
   VITE_API_BASE_URL=http://localhost:3000/api
   ```

4. **Start the Development Servers:**
   You can start both the frontend and backend concurrently from the root directory:
   ```bash
   npm run dev
   ```
   - The **Client** will typically be accessible at: `http://localhost:5173`
   - The **Server API** will typically be accessible at: `http://localhost:3000`

---

## 🛡️ Security

Studia-AI takes application security seriously by implementing:
- Comprehensive middleware defenses: `helmet`, `cors`, `express-rate-limit`, `hpp`.
- NoSQL Injection protection via `express-mongo-sanitize`.
- Defensive graceful shutdown strategies for DB & Socket cleanly unmounting. 
- Strong Argon2 password hashing algorithms.

---

## 📜 License

Created for Studia-AI. All rights reserved.
