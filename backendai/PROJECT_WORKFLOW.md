# 🧠 AI Interview Prep — Full Project Workflow

## Overview

This is a full-stack AI-powered interview preparation app.
- **Backend**: Node.js + Express + MongoDB (Mongoose)
- **Frontend**: React (Vite) with React Router
- **AI**: Google Gemini API (`gemini-2.5-flash`)

---

## 📁 Project Structure

```
GENAI/
├── backendai/
│   └── src/
│       ├── app.js                  ← Express app setup (middleware + routes)
│       ├── config/
│       │   └── database.js         ← MongoDB connection
│       ├── models/
│       │   ├── user.model.js       ← User schema (username, email, password)
│       │   ├── interviewReport.model.js ← Interview report schema (AI output + inputs)
│       │   └── blacklist.model.js  ← Blacklisted JWT tokens (for logout)
│       ├── controllers/
│       │   ├── auth.controller.js  ← Register, Login, Logout, GetMe
│       │   └── interview.controller.js ← Generate interview report
│       ├── middleware/
│       │   ├── auth.middleware.js  ← JWT verification + blacklist check
│       │   └── file.middleware.js  ← Multer (PDF upload, in memory, max 6MB)
│       ├── routes/
│       │   ├── auth.routes.js      ← /api/auth/*
│       │   └── interview.routes.js ← /api/interview/*
│       └── services/
│           └── ai.service.js       ← Gemini AI call + schema definition
│
└── frontendai/
    └── src/
        ├── main.jsx                ← React DOM entry point
        ├── App.jsx                 ← RouterProvider setup
        ├── app.routes.jsx          ← Route definitions
        └── features/
            ├── auth/
            │   ├── pages/
            │   │   ├── Login.jsx
            │   │   └── Register.jsx
            │   └── components/
            │       └── Protected.jsx  ← Protects private routes
            └── interview/
                ├── pages/
                │   └── Home.jsx    ← (In progress)
                └── services/       ← (In progress)
```

---

## 🔄 Flow 1 — User Registration (`POST /api/auth/register`)

**When**: A new user signs up.

```
Client → POST /api/auth/register { username, email, password }
         ↓
  auth.routes.js → registerUserController
         ↓
  1. Validate: all 3 fields must be present → 400 if missing
  2. Check DB: does username OR email already exist? → 400 if yes
  3. Hash the password using bcrypt (10 salt rounds)
  4. Save new User to MongoDB
  5. Sign a JWT token { id, username } expiring in 7 days
  6. Set token as a browser cookie
  7. Return 201 with { id, username, email }
```

**Why bcrypt?** Passwords must never be stored as plain text. bcrypt hashes them so even if the DB is leaked, passwords are safe.

**Why JWT in a cookie?** Cookie is sent automatically on every request, so the client doesn't need to manually attach the token.

---

## 🔄 Flow 2 — User Login (`POST /api/auth/login`)

**When**: A returning user logs in.

```
Client → POST /api/auth/login { email, password }
         ↓
  auth.routes.js → loginUserController
         ↓
  1. Validate: both fields required → 400 if missing
  2. Find user by email → 400 if not found
  3. Compare submitted password with stored bcrypt hash → 400 if wrong
  4. Sign a new JWT token { id, username } expiring in 7 days
  5. Set token as a browser cookie
  6. Return 200 with { id, username, email }
```

---

## 🔄 Flow 3 — User Logout (`GET /api/auth/logout`)

**When**: User logs out.

```
Client → GET /api/auth/logout (with cookie or Authorization header)
         ↓
  auth.routes.js → logoutUserController
         ↓
  1. Extract token from cookie or Authorization header
  2. If no token → 401 "already logged out"
  3. Save the token to TokenBlacklist collection in MongoDB
  4. Clear the cookie from browser
  5. Return 200 "Logout successful"
```

**Why a blacklist?** JWTs can't be "deleted" since they're stateless. By saving them in a blacklist, you can reject them on every subsequent request even if they're technically still valid.

---

## 🔄 Flow 4 — Get Current User (`GET /api/auth/get-me`)

**When**: Frontend needs to know who is currently logged in (e.g., on page refresh).

```
Client → GET /api/auth/get-me (with cookie)
         ↓
  authMiddleware.authUser → (if valid) → getMeController
         ↓
  1. [Middleware] Extract token from cookie / header
  2. [Middleware] Check blacklist → 401 if blacklisted
  3. [Middleware] Verify JWT signature → decode { id, username }
  4. [Middleware] Attach decoded data to req.user
  5. [Controller] Find user in DB by req.user.id
  6. Return 200 with { id, username, email }
```

---

## 🛡️ Auth Middleware (`authMiddleware.authUser`)

**Applied to**: All private routes (`/api/interview/*`, `/api/auth/get-me`)

**What it does step by step:**
1. Looks for token in `req.cookies.token` first, then `Authorization: Bearer <token>` header
2. Rejects if no token found → 401
3. Checks if token exists in the **blacklist** collection → 401 if found (means user logged out)
4. Verifies JWT signature using `JWT_SECRET` → catches tampered/expired tokens
5. Sets `req.user = decodedToken` (gives access to `req.user.id` and `req.user.username` downstream)
6. Calls `next()` to continue to the actual route handler

---

## 🔄 Flow 5 — Generate Interview Report (`POST /api/interview/`)

**When**: Logged-in user uploads their resume PDF + fills in job description + self description.

```
Client → POST /api/interview/ (multipart/form-data)
         Fields: resume (PDF file), selfDescription, jobDescription
         ↓
  [1] authMiddleware.authUser      ← verify JWT, attach req.user
         ↓
  [2] upload.single("resume")      ← Multer reads PDF into memory (max 6MB)
         ↓
  [3] generateInterviewReportController
         ↓
  [4] pdfParse reads buffer → extracts raw text from PDF
         ↓
  [5] ai.service.js: generateInterviewReport(resume, selfDescription, jobDescription)
       └─ Builds a prompt string
       └─ Calls Gemini API (gemini-2.5-flash) with:
            - responseMimeType: "application/json"
            - responseSchema: structured schema (matchScore, technicalQuestions,
              behavioralQuestions, skillGaps, preparationPlans)
       └─ Parses response as JSON
       └─ Returns structured object
         ↓
  [6] Save to MongoDB (InterviewReport collection):
       - jobDescription, selfDescription, resume (text)
       - matchScore, technicalQuestions, behavioralQuestions
       - skillGaps (severity auto-lowercased), preparationPlans
       - user: req.user.id  ← links report to the logged-in user
         ↓
  [7] Return 201 with the full saved report
```

**Why memory storage for PDF?** We don't need to save the file on disk — we only need to extract text from it. Memory storage is faster and cleaner.

**Why Gemini's `responseSchema`?** Without it, Gemini returns free-form text. The schema forces it to return valid, structured JSON every time.

---

## 📦 Database Collections

| Collection | Purpose |
|---|---|
| `users` | Stores registered users (username, email, hashed password) |
| `interviewreports` | Stores AI-generated reports linked to a user |
| `tokenblacklists` | Stores invalidated JWT tokens (logout tracking) |

---

## 🌐 Frontend Routes

| Path | Component | Access |
|---|---|---|
| `/` | Home page (placeholder) | 🔒 Protected (requires login) |
| `/login` | Login.jsx | Public |
| `/register` | Register.jsx | Public |

**Why `Protected` component?** It wraps private routes. If the user is not logged in, it redirects them to `/login` automatically.

---

## 🔑 Environment Variables Required

```
JWT_SECRET=your_jwt_secret_here
GOOGLE_API_KEY=your_gemini_api_key_here
MONGODB_URI=your_mongodb_connection_string_here
```

---

## 🚀 How to Run

```bash
# Backend (runs on port defined in your index.js / server entry)
cd backendai
npm run dev

# Frontend (runs on http://localhost:5173)
cd frontendai
npm run dev
```

CORS is configured to allow requests only from `http://localhost:5173`.
