# CrackJob — AI-Powered Interview Preparation & Targeted Resume Platform

**CrackJob** is a full-stack AI interview coaching application built with the MERN stack and Google Gemini AI. Upload your resume (or write a quick self-description) alongside any target job description to generate a personalized **Job Match Score**, **role-specific Technical & Behavioral Questions** (complete with interviewer intention and model answers), **Skill Gap Detection**, a **Day-by-Day Preparation Roadmap**, and a **Targeted ATS-Friendly Resume PDF**.

---

## Screenshots

### Landing Page — Hero
![CrackJob Landing Page Hero](./screenshots/01-landing-hero.jpg)

### Core Capabilities ("What You Get")
![Everything You Need to Crack the Interview](./screenshots/02-landing-features.jpg)

### Under the Hood — AI Interview Coach
![AI Interview Coach — Resume Intelligence & Question Generation](./screenshots/03-landing-ai-coach.jpg)

### Study Plan & Comparison
![Prep Planning and Comparison — With CrackJob vs Without Prep](./screenshots/04-landing-comparison.jpg)

### Frequently Asked Questions & Call to Action
![FAQ and Create Free Account CTA](./screenshots/05-landing-faq.jpg)

### Authentication — Login
![Login Page](./screenshots/06-login.jpg)

### Interview Strategy Generator Dashboard
![Target Job Description and Resume PDF Upload with Live Preview](./screenshots/07-dashboard-upload.png)

### Interview Report — Technical Questions, Match Score & Skill Gaps
![Interview Report showing Technical Questions, Match Score, and Skill Gaps](./screenshots/08-report-technical-questions.png)

### Interview Report — Day-by-Day Preparation Road Map
![Interview Report showing 5-Day Preparation Road Map](./screenshots/09-report-roadmap.png)

---

## Features

- **Resume PDF Parsing & Live Preview:** Upload a PDF resume (handled in-memory via Multer up to 3 MB, parsed server-side with `pdf-parse`) with an inline document preview before submission, or provide a quick self-description.
- **Job Match Score (0–100%):** Evaluates candidate fit against the pasted job description and visualizes it with a circular match gauge.
- **Tailored Technical Questions:** Generates project- and role-specific technical questions, each paired with the **interviewer's intention** and a **structured model answer**.
- **Tailored Behavioral Questions:** Generates likely behavioral questions with interviewer intent and response guidance.
- **Skill Gap Detection:** Identifies missing skills ranked by severity (`low`, `medium`, `high`).
- **Day-by-Day Preparation Roadmap:** Produces a structured multi-day study schedule with daily focus topics and actionable tasks.
- **Targeted Resume PDF Export:** Uses Google Gemini AI to generate tailored, ATS-friendly resume HTML and converts it to a downloadable A4 PDF via headless **Puppeteer**.
- **Report History:** Automatically saves generated interview reports to MongoDB so users can revisit past plans anytime.
- **Secure Authentication:** Password hashing with `bcryptjs`, JWT sessions stored in `httpOnly` cookies (with `secure` and `sameSite: "none"` in production), protected frontend routes, and server-side token blacklisting on logout.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React 19, Vite 8, React Router 8, Axios, Sass (SCSS) |
| **Backend** | Node.js, Express 5, Mongoose 9, Multer, `cookie-parser`, CORS |
| **Database** | MongoDB (Local MongoDB Server or MongoDB Atlas) |
| **AI & Schema Validation** | Google GenAI SDK (`@google/genai`, `gemini-3.5-flash`), Zod 4 (`zod`, `zod-to-json-schema`) |
| **PDF Processing** | `pdf-parse` (extracting resume text), `puppeteer` (rendering targeted HTML resumes to PDF) |
| **Authentication** | `jsonwebtoken`, `bcryptjs`, HTTP-only cookies + MongoDB token blacklist |

---

## Project Structure

```text
GENAI/
├── Backend/
│   ├── server.js                           # Entry point (loads .env, connects DB, starts Express)
│   ├── package.json
│   └── src/
│       ├── app.js                          # Express app, JSON/cookie middleware, CORS, route mounting
│       ├── config/
│       │   └── database.js                 # Mongoose connection setup
│       ├── controller/
│       │   ├── auth.controller.js          # Register, login, logout (blacklist), get-me handlers
│       │   └── interview.controller.js     # Generate report, fetch report(s), export targeted resume PDF
│       ├── middlewares/
│       │   ├── auth.middleware.js          # JWT cookie verification & blacklist check
│       │   └── file.middleware.js          # Multer in-memory upload config (3 MB limit)
│       ├── models/
│       │   ├── user.model.js               # User schema (name, email, hashed password)
│       │   ├── interviewReport.model.js    # Full interview strategy & roadmap schema
│       │   └── blacklist.model.js          # Invalidated JWT tokens
│       ├── routes/
│       │   ├── auth.routes.js              # /api/auth/* routes
│       │   └── interview.routes.js         # /api/interview/* routes
│       └── services/
│           └── ai.service.js               # Gemini AI structured report & Puppeteer PDF generation
├── Frontend/
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── app.routes.jsx                  # Routes: /, /login, /register, /home, /interview/:interviewId
│       ├── components/
│       │   └── HomeButton.jsx
│       └── features/
│           ├── Landing/                    # Landing page (hero, features, AI coach, comparison, FAQ)
│           ├── auth/                       # Auth context, hooks, API client, login/register pages, Protected wrapper
│           └── interview/                  # Interview context, hooks, API client, Home & Interview report pages
├── screenshots/                            # Application screenshots used in this README
└── README.md
```

---

## API Endpoints

### Authentication (`/api/auth`)

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Register a new user (`name`, `email`, `password`) and set auth cookie |
| `POST` | `/api/auth/login` | Public | Authenticate user (`email`, `password`) and set auth cookie |
| `POST` | `/api/auth/logout` | Public | Blacklist current JWT token and clear auth cookie |
| `GET` | `/api/auth/get-me` | Private | Return currently authenticated user profile |

### Interview & Resume (`/api/interview`)

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/interview/` | Private | Generate and save an AI interview report (`multipart/form-data`: `resume`, `jobDescription`, `selfDescription`) |
| `GET` | `/api/interview/` | Private | Retrieve summary list of all interview reports for the logged-in user |
| `GET` | `/api/interview/report/:interviewId` | Private | Retrieve full details of a specific interview report |
| `POST` | `/api/interview/resume/pdf/:interviewReportId` | Private | Generate and download a targeted ATS-friendly resume PDF for the report |

---

## Getting Started

### Prerequisites

- **Node.js** (v18+ recommended) and **npm**
- **MongoDB** (local MongoDB Server running on port `27017`, or a MongoDB Atlas cluster)
- **Google Gemini API Key** (from Google AI Studio)

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd GENAI
```

### 2. Configure Environment Variables

Create a `.env` file inside `Backend/`:

```env
MONGO_URI=mongodb://127.0.0.1:27017/interview-ai
JWT_SECRET=your_secure_jwt_secret
GOOGLE_GENAI_API_KEY=your_google_gemini_api_key

# Optional
PORT=3000
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

*(Optional)* Create a `.env` file inside `Frontend/` if your backend runs on a custom URL:

```env
VITE_API_BASE_URL=http://localhost:3000
```

### 3. Install Dependencies

```bash
# Install backend dependencies
cd Backend
npm install

# Install frontend dependencies
cd ../Frontend
npm install
```

### 4. Run the Application

Open two terminals from the project root:

**Terminal 1 — Start Backend (`http://localhost:3000`):**

```bash
cd Backend
npm start
```

*(Or `npm run dev` if you have `nodemon` installed.)*

**Terminal 2 — Start Frontend (`http://localhost:5173`):**

```bash
cd Frontend
npm run dev
```

Open **http://localhost:5173** in your browser to use CrackJob.

---

## Available Scripts

### Backend (`Backend/package.json`)
- `npm start` — Run the Express server with Node.js (`node server.js`)
- `npm run dev` — Run the server with auto-reload (`npx nodemon server.js`)

### Frontend (`Frontend/package.json`)
- `npm run dev` — Start the Vite development server
- `npm run build` — Build the production bundle to `Frontend/dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run ESLint across the frontend codebase
