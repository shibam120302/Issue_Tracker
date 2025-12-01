## Issue Tracker – React · Tailwind · Node · MongoDB

This is a simple full‑stack issue tracker application with:

- **Frontend**: React, React Router, Tailwind CSS, Vite
- **Backend**: Node.js, Express, MongoDB (Mongoose), JWT auth

### Features

- **User auth**: Signup + login, JWT stored in `localStorage`, protected routes
- **Issues**:
  - Create, edit, delete
  - Status workflow: **Open → In Progress → Resolved → Closed**
  - Priority: Low / Medium / High / Critical
  - Basic time fields: estimate hours + spent hours
  - Reporter + optional assignee (by user id)
- **Dashboard**:
  - Summary counters (total, open, in‑progress, resolved, closed)
  - Filter/search by status, priority, and title
- **Issue detail view**:
  - Status updates with workflow chips
  - Activity log (created / updated / status changes / comments)
  - Comment thread for collaboration

### Backend setup

1. **Env file** in `backend/.env`:

   ```bash
   MONGO_URL=mongodb://127.0.0.1:27017/issue_tracker
   JWT_SECRET=your_jwt_secret_here
   PORT=4000
   ```

2. **Install deps**:

   ```bash
   cd backend
   npm install
   ```

3. **Run backend**:

   ```bash
   npm run dev
   # or
   npm start
   ```

   The API will be on `http://localhost:4000`.

### Frontend setup

1. **Install deps**:

   ```bash
   cd frontend
   npm install
   ```

2. **Run dev server**:

   ```bash
   npm run dev
   ```

   The app runs on `http://localhost:5173` and proxies `/api` to the backend (see `vite.config.mjs`).

### Usage flow

1. Open the app in your browser.
2. **Sign up** a new user on the auth screen.
3. After sign‑up, **log in**; you’ll be redirected to the dashboard.
4. Create issues, update status, add comments, and navigate between dashboard and issue detail.


