# 🤖 AI Resume Builder + Job Matcher

A full-stack MERN application that helps you build ATS-optimized resumes, match jobs, and track applications — powered by OpenAI.

## Features
- 📄 Resume Builder with live preview & PDF export
- 🤖 AI Resume Improvement (OpenAI)
- 📊 ATS Score Checker
- 🎯 Job Matcher — paste any job description to get match score
- 📝 AI Cover Letter Generator
- 📁 Job Application Tracker with status management

## Tech Stack
- **Frontend:** React, Vite, React Router
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **AI:** OpenAI GPT-3.5-turbo

---

## 🚀 How to Run

### Step 1 — Setup Backend
```bash
cd backend
npm install
```

Edit `.env` and add your OpenAI API key:
```
OPENAI_API_KEY=sk-proj-your-key-here
```

Start backend:
```bash
npm run dev
```

### Step 2 — Setup Frontend
Open a new terminal:
```bash
cd frontend
npm install
npm run dev
```

### Step 3 — Open Browser
```
http://localhost:5173
```

---

## 📁 Project Structure
```
ai-resume-builder/
├── backend/
│   ├── config/db.js
│   ├── models/          (User, Resume, JobApplication)
│   ├── routes/          (auth, resume, jobs)
│   ├── middleware/      (authMiddleware)
│   ├── services/        (aiService - OpenAI)
│   ├── server.js
│   └── .env
└── frontend/
    └── src/
        ├── pages/       (Home, Login, Register, Dashboard, BuildResume, JobMatcher, Applications, CoverLetter)
        ├── components/  (Navbar, ResumePreview)
        ├── context/     (AuthContext)
        └── api/         (api.js)
```

## API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET  | /api/resume | Get my resume |
| POST | /api/resume | Save resume |
| POST | /api/resume/improve | AI improve resume |
| POST | /api/resume/score | Get ATS score |
| POST | /api/resume/match | Match job description |
| POST | /api/resume/cover-letter | Generate cover letter |
| GET  | /api/jobs | Get all applications |
| POST | /api/jobs | Add application |
| PUT  | /api/jobs/:id | Update application |
| DELETE | /api/jobs/:id | Delete application |
