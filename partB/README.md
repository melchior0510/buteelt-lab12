# Part B — Build (Хэрэгжилт)

Mini Library системийн үндсэн features-уудыг implement хийсэн фаз.

## Features Implemented

1. ✅ **Book Management** — Create, Read, Update, Delete
2. ✅ **Member Management** — CRUD operations
3. ✅ **Loan Tracking** — Loan out, return, overdue tracking
4. ✅ **Search & Filter** — Books & members search
5. ✅ **Statistics Dashboard** — Basic analytics

## Directory Structure

```
partB/
├── src/
│   ├── app.js                 # Express application
│   ├── database.js            # SQLite initialization
│   ├── routes/
│   │   ├── books.js           # Book endpoints
│   │   ├── members.js         # Member endpoints
│   │   └── loans.js           # Loan endpoints
│   └── services/
│       ├── bookService.js     # Book business logic
│       ├── memberService.js   # Member business logic
│       └── loanService.js     # Loan business logic
├── tests/                     # Jest unit tests
├── public/                    # Static assets
├── package.json               # Node dependencies
├── README.md                  # Build instructions
└── ai-sessions/               # AI chat logs
```

## Build & Run

```bash
cd partB
npm install
npm run dev        # Development with hot-reload
npm start          # Production
npm test           # Run unit tests
npm run lint       # Code quality check
```

## Testing
- **Unit Tests:** ≥10 tests covering happy path + edge cases
- **Framework:** Jest + Supertest
- **Coverage:** Aim for 70%+

## Git Workflow
- ≥15 commits across ≥5 different days
- Conventional Commits format (feat:, fix:, docs:, test:)
- Co-Authored-By for AI-assisted commits

## Key Files Generated
- **src/database.js** — SQLite schema & initialization
- **src/app.js** — Express middleware & routes
- **src/routes/*.js** — HTTP endpoint handlers
- **src/services/*.js** — Business logic layer
- **tests/*.test.js** — Unit tests with AI review
