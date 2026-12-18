# Quizify — MERN Stack

A React + Express + MongoDB conversion of the supplied Quizify HTML prototype.

## Requirements
- Node.js LTS (includes npm)
- VS Code
- MongoDB Atlas account (or a local MongoDB server)

## Project structure

```text
quizify-mern/
├── client/                 # React + Vite frontend
│   └── src/                # App.jsx and original Quizify styling
├── server/                 # Express API
│   ├── config/db.js
│   ├── middleware/auth.js
│   ├── models/              # User, Question, Attempt
│   ├── routes/              # Authentication, questions, attempts
│   ├── .env.example
│   ├── seed.js
│   └── server.js
├── package.json
└── README.md
```

## Step 1 — Configure MongoDB Atlas
1. Sign in to https://www.mongodb.com/atlas and create a free cluster.
2. In **Database Access**, create a database username and password.
3. In **Network Access**, add your current IP address. For a temporary learning setup only, you can allow `0.0.0.0/0`; restrict this before production.
4. Open **Connect → Drivers → Node.js** and copy the connection string.
5. Replace `<password>` with your database user's password and add the database name `quizify`, for example:

```text
mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/quizify?retryWrites=true&w=majority
```

If the password contains special characters, URL-encode them. Do not share your real connection string.

## Step 2 — Create your environment file
1. Open the `server` folder.
2. Copy `.env.example` and rename the copy to `.env` (exactly `.env`, not `.env.txt`).
3. Put your Atlas connection string in `MONGO_URI`.
4. Replace `JWT_SECRET` with a long random private value. Example for local learning: `quizify_local_secret_change_this_please_123456789`.
5. To create the first admin account, fill in these optional variables in `.env`:

```env
ADMIN_NAME=Quizify Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=ChooseA_Strong_Admin_Password
```

Keep `.env` private. Never upload it to GitHub or send it in screenshots.

## Step 3 — Install dependencies
Open the `quizify-mern` folder in VS Code. Open **Terminal → New Terminal**, then run:

```bash
npm install
npm run install:all
```

## Step 4 — Insert sample questions and admin account
Run this from the project root:

```bash
npm run seed --prefix server
```

This inserts the original sample questions only if the question collection is empty. If the optional `ADMIN_EMAIL` and `ADMIN_PASSWORD` are configured, it creates that admin account.

## Step 5 — Start Quizify
From the project root, run:

```bash
npm run dev
```

Open the frontend at **http://localhost:5173**. The backend API runs at **http://localhost:5000**. You can check the API at http://localhost:5000/api/health.

Sign in using the admin email/password configured in `server/.env`, or register a normal learner account.

## Permissions
- Students can register, sign in, take quizzes, view their own attempts and edit their display name.
- Admin accounts can also create and delete questions and see the shared attempt/leaderboard data.
- New public registrations always receive the `student` role. Admin access is provisioned by the server seed configuration, not by a public registration form.

## Troubleshooting
- **MongoServerSelectionError / IP not allowed:** add your current IP in Atlas Network Access and wait a minute.
- **Authentication failed:** verify the Atlas database username/password. This is not necessarily your MongoDB Atlas website login.
- **Invalid scheme:** connection string should begin with `mongodb+srv://` or `mongodb://`.
- **MONGO_URI is missing:** confirm the file is named `server/.env` and contains `MONGO_URI=...`.
- **Port already in use:** close the other process using port 5000 or change `PORT` in `server/.env`.
- **Admin cannot create questions:** sign in with the admin account created by `npm run seed`; learner accounts cannot use admin routes.

## Important
This is a student-project starter. Before deploying publicly, add rate limiting, email verification/password reset, stronger validation, production secrets management, HTTPS, backups, and appropriate privacy/security review. Never commit `.env`.
