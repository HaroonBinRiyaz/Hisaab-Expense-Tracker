# Hisaab حساب

A full-stack personal finance tracker. Track income and expenses, see where your money goes, and keep your data private to your own account.

*Hisaab* (حساب) means "account" or "reckoning" in Hindi/Urdu.

## Features

- **Authentication**: email/password signup and login, plus Google sign-in through Firebase
- **Per-user data**: every user sees only their own transactions (JWT-protected API)
- **Dashboard**: total balance, income and expense cards, income vs expense bar chart, spending-by-category donut chart, and recent transactions
- **Transactions page**: add, delete, search, and filter by category and type, with custom categories
- **Persistent storage**: all data is stored in MongoDB
- **Responsive design**: built mobile-first with Tailwind CSS

## Tech Stack

| Layer | Tools |
|---|---|
| Frontend | React, Vite, React Router, Tailwind CSS, Recharts, Lucide icons |
| Backend | Node.js, Express |
| Database | MongoDB Atlas, Mongoose |
| Auth | JWT, bcryptjs, Firebase Authentication (Google) |

## Project Structure

```
Hisaab-Personal-Finance-Tracker/
├── src/                      # React frontend
│   ├── pages/                # Home, Login, Signup, Dashboard, Transactions
│   ├── components/           # Navbar, Hero, Footer
│   ├── AppLayout.jsx         # Auth guard + shared transaction state
│   ├── api.js                # API URL and auth header helpers
│   └── firebase.js           # Firebase client config
├── hisaab-backend/           # Express API
│   ├── config/               # Firebase Admin setup
│   ├── middleware/           # JWT auth middleware
│   ├── models/               # User and Transaction schemas
│   ├── routes/               # Auth and Transaction routes
│   └── server.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+
- A MongoDB Atlas cluster (free tier works)
- A Firebase project with Google sign-in enabled

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/Hisaab-Personal-Finance-Tracker.git
cd Hisaab-Personal-Finance-Tracker
```

### 2. Set up the backend

```bash
cd hisaab-backend
npm install
```

Create `hisaab-backend/.env`:

```
PORT=3000
MONGO_URI=your-mongodb-connection-string
JWT_SECRET=a-long-random-string
```

Download a service account key from Firebase (**Project settings → Service accounts → Generate new private key**) and save it as `hisaab-backend/serviceAccountKey.json`. Never commit this file.

Start the server:

```bash
npm run dev
```

### 3. Set up the frontend

From the project root:

```bash
npm install
```

Create `.env` in the project root:

```
VITE_API_URL=http://localhost:3000/api
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_APP_ID=your-app-id
```

Start the app:

```bash
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## API Reference

All `/api/transactions` routes require an `Authorization: Bearer <token>` header.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Create an account |
| POST | `/api/auth/login` | Log in with email and password |
| POST | `/api/auth/firebase` | Log in or sign up with a Firebase (Google) ID token |
| GET | `/api/transactions` | List the current user's transactions |
| POST | `/api/transactions` | Create a transaction |
| DELETE | `/api/transactions/:id` | Delete a transaction |

A transaction looks like:

```json
{
  "id": "6b23ac4c5064b53bd5ed3e28",
  "name": "Grocery",
  "category": "Food",
  "type": "Expense",
  "date": "2026-12-17",
  "amount": 84.5
}
```

## Security Notes

- Passwords are hashed with bcrypt and never stored in plain text
- Transaction queries are always scoped to the authenticated user
- `.env` files and `serviceAccountKey.json` are git-ignored. Keep them out of version control

## Roadmap

- [ ] Edit transactions
- [ ] Dark mode
- [ ] Empty states for charts
- [ ] Shared Navbar component
- [ ] Deployment (Vercel + Render)

## Images

![Project Screenshot](./images/Dashboard.png)
![Project Screenshot](./images/Landing.png)
![Project Screenshot](./images/signup.png)
![Project Screenshot](./images/Transactions.png)


## Author

Built by Haroon Bin Riyaz.