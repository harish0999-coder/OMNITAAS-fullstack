# Login Application — React + Node.js

A full-stack login application built with React (frontend) and Node.js/Express (backend).

## Features

- Login page with username and password fields
- Backend API `POST /login` with bcrypt password hashing
- Navigation to Welcome page on successful login
- Error message display for invalid credentials
- **Remember username** across sessions using localStorage
- Rate limiting (10 attempts per 15 min per IP)
- Show/hide password toggle
- Animated UI with loading and success states
- Environment variable support via dotenv

## Test Credentials

| Field    | Value   |
|----------|---------|
| Username | `admin` |
| Password | `admin` |

---

## Project Structure

```
login-app/
├── backend/
│   ├── server.js          # Express API server
│   ├── package.json
│   └── .env               # Environment variables
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js         # Router setup (React Router v6)
│   │   ├── Login.js       # Login page component
│   │   ├── Welcome.js     # Welcome page component
│   │   └── index.js       # React entry point
│   └── package.json
└── README.md
```

---

## Setup & Running

### 1. Backend

```bash
cd backend
npm install
node server.js
# Server runs on http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
npm install
npm start
# App runs on http://localhost:3000
```

---

## API Reference

### `POST /login`

**Request body:**
```json
{ "username": "admin", "password": "admin" }
```

**Success (200):**
```json
{ "message": "Login successful", "username": "admin" }
```

**Error (401):**
```json
{ "message": "Invalid credentials. Please try again." }
```

**Rate limit (429):**
```json
{ "message": "Too many login attempts. Please try again later." }
```

---

## Security Features

| Feature | Implementation |
|---|---|
| Password hashing | `bcrypt` with salt rounds 10 |
| Rate limiting | `express-rate-limit` — 10 req/15 min per IP |
| Environment variables | `dotenv` for sensitive config |
| CORS | Controlled via `cors` package |

---

## HTTP Status Codes Used

| Code | Meaning |
|------|---------|
| 200 | Login successful |
| 400 | Missing username or password |
| 401 | Invalid credentials |
| 429 | Too many requests (rate limit) |
| 500 | Internal server error |

---

## Tech Stack

- **Frontend**: React 18, React Router v6, Axios
- **Backend**: Node.js, Express, bcrypt, express-rate-limit, dotenv, cors
- **Fonts**: Syne (headings), DM Mono (body)
