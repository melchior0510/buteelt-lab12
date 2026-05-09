# Mini Library System — Бие даалт 13

## 🎯 Project Overview

**Mini Library** нь жижиг номын сангийн удирдлагын REST API үүсэвэр хөгжүүлэлтийн төслүүн юм.
Node.js + Express + SQLite ашиглан хийгдсэн болно.

**This is Part of F.CSM311: AI-Assisted Software Construction**

---

## 📋 Project Structure

```
bie-daalt-13/
├── README.md                 # This file
├── CLAUDE.md                 # Build conventions, no-go zones
├── .claude/commands/         # Custom slash commands (≥4)
│   ├── review.md
│   ├── test.md
│   ├── docs.md
│   ├── commit.md
│   ├── security.md
│   └── refactor.md
│
├── partA/                    # Phase 1: Planning
│   ├── PROJECT.md
│   ├── ARCHITECTURE.md
│   ├── STACK-COMPARISON.md
│   ├── README.md
│   ├── adr/0001-stack-decision.md
│   └── ai-sessions/plan.md
│
├── partB/                    # Phase 2: Build
│   ├── src/
│   │   ├── app.js
│   │   ├── database.js
│   │   ├── routes/
│   │   └── services/
│   ├── tests/
│   ├── public/
│   ├── package.json
│   ├── README.md
│   └── ai-sessions/
│
├── partC/                    # Phase 3: Reflect
│   ├── AI-USAGE-REPORT.md    # ≥1500 words
│   ├── adr/0002-response-format.md
│   ├── SELF-EVALUATION.md
│   └── README.md
│
└── .gitignore
```

---

## 🚀 Quick Start

### Install dependencies
```bash
cd partB
npm install
```

### Run development server
```bash
npm run dev
```

The API will be available at `http://localhost:3000`

### Health check
```bash
curl http://localhost:3000/health
```

### Run tests
```bash
npm test
```

---

## 📚 Features

### 1. Book Management
- Create, Read, Update, Delete books
- Search by title/author
- Filter by category
- Track available copies

### 2. Member Management
- Register library members
- Store contact information
- Manage membership records

### 3. Loan Tracking
- Borrow books (decrement available copies)
- Return books (increment available copies)
- Track loan status (active, returned, overdue)
- Monitor due dates

### 4. Search & Analytics
- Full-text search on books and members
- Category-based filtering
- Statistics dashboard (planned)

---

## 🛠️ Technology Stack

| Layer | Technology | Reason |
|-------|-----------|--------|
| **Runtime** | Node.js | JavaScript full-stack |
| **Framework** | Express.js | Lightweight, fast setup |
| **Database** | SQLite | No external DB, dev-friendly |
| **Testing** | Jest + Supertest | Industry standard |
| **Linting** | ESLint | Code quality |

See [partA/STACK-COMPARISON.md](partA/STACK-COMPARISON.md) for detailed comparison.

---

## 📖 API Endpoints

### Books
- `GET /api/books` — List all books
- `GET /api/books/:id` — Get book by ID
- `POST /api/books` — Create new book
- `PUT /api/books/:id` — Update book
- `DELETE /api/books/:id` — Delete book

### Members
- `GET /api/members` — List all members
- `GET /api/members/:id` — Get member by ID
- `POST /api/members` — Register new member
- `PUT /api/members/:id` — Update member
- `DELETE /api/members/:id` — Delete member

### Loans
- `GET /api/loans` — List all loans
- `GET /api/loans/:id` — Get loan by ID
- `POST /api/loans` — Borrow book
- `PUT /api/loans/:id/return` — Return book

---

## 🧪 Testing

Run all tests with coverage:
```bash
npm test

# Watch mode
npm run test:watch

# Coverage report
npm run test:coverage
```

**Test files:**
- `tests/book.test.js` — Book CRUD + edge cases
- `tests/member.test.js` — Member CRUD + edge cases
- `tests/loan.test.js` — Loan + return operations
- `tests/health.test.js` — Health checks

**Coverage Goal:** ≥70%

---

## 📝 Conventions

See [CLAUDE.md](CLAUDE.md) for complete conventions including:
- Code style (ES Modules, async/await)
- Naming conventions (camelCase, PascalCase, kebab-case)
- Error handling
- Response format
- Security best practices
- No-go zones

---

## 🤖 AI-Assisted Development

This project was developed using AI (Claude) with strict review practices:

### Custom Slash Commands
Use these in your AI chat to streamline development:

```
@Claude /review src/routes/books.js
@Claude /test tests/book.test.js --generate
@Claude /docs partB --readme
@Claude /commit feat(books) add filtering
@Claude /security --scan
@Claude /refactor src/services/bookService.js
```

See [.claude/commands/](./claude/commands/) for details.

### AI Usage Documentation
- **Part A:** [Planning AI session](partA/ai-sessions/plan.md)
- **Part B:** [Build AI sessions](partB/ai-sessions/) (3+ logs)
- **Part C:** [AI Usage Report](partC/AI-USAGE-REPORT.md) (1500+ words with hallucination examples)

---

## ⚡ Development Workflow

### Making Changes

1. **Plan** — Create a feature branch
   ```bash
   git checkout -b feat/member-search
   ```

2. **Build** — Write code + tests
   ```bash
   npm test    # Ensure tests pass
   npm run lint # Check code quality
   ```

3. **Commit** — Use Conventional Commits
   ```bash
   git commit -m "feat(members): add search functionality"
   git commit -m "test(members): add search test cases"
   ```

4. **Review** — Request code review for security-sensitive changes
   ```
   @Claude /review src/routes/members.js
   @Claude /security --scan
   ```

### Git Requirements
- ≥15 commits total
- ≥5 different days (no single-day rush)
- Conventional Commits format
- AI-assisted commits marked: `Co-Authored-By: Claude <noreply@anthropic.com>`

---

## 📊 Project Phases

### Phase A: Planning ✅
- [x] Technology stack selection
- [x] Architecture design (Mermaid diagram)
- [x] Folder structure definition
- [x] CLAUDE.md conventions
- [x] ADR-001 (stack decision)
- [x] AI planning session notes

### Phase B: Build (In Progress)
- [x] Implement 3-5 core features
- [x] Write ≥10 unit tests
- [x] Create 4+ custom slash commands
- [x] Update CLAUDE.md
- [x] Generate 3+ AI session logs
- [ ] Complete ≥15 commits over 5+ days

### Phase C: Reflect (Todo)
- [ ] Write AI Usage Report (1500+ words)
- [ ] Document 2+ hallucinations caught
- [ ] Security/license review (1+ example)
- [ ] ADR-002 (architectural decision)
- [ ] Self-evaluation questionnaire

---

## 🔐 Security Notes

✅ **Implemented:**
- SQL parameterized queries (no injection risk)
- Input validation on required fields
- Proper error handling
- CORS configuration

⚠️ **Future Improvements:**
- JWT authentication
- Rate limiting
- Input sanitization (length limits)
- Request logging
- Database encryption at rest

See [partC/AI-USAGE-REPORT.md](partC/AI-USAGE-REPORT.md#3-security--license-considerations) for security analysis.

---

## 🐛 Troubleshooting

### Port already in use
```bash
# Find process on port 3000
lsof -i :3000

# Kill it
kill -9 <PID>
```

### Database locked
SQLite locks on concurrent writes. In development:
```bash
rm library.db
npm run db:init
```

### Test failures
```bash
npm test -- --verbose
npm test -- <test_file.test.js>  # Single file
```

---

## 📚 References

- **OWASP Top 10:** https://owasp.org/www-project-top-ten/
- **Express.js:** https://expressjs.com/
- **SQLite:** https://www.sqlite.org/
- **Jest:** https://jestjs.io/
- **Conventional Commits:** https://www.conventionalcommits.org/

---

## ✨ Key Files

| File | Purpose |
|------|---------|
| [CLAUDE.md](CLAUDE.md) | Build conventions, no-go zones |
| [partA/PROJECT.md](partA/PROJECT.md) | Project specification |
| [partA/ARCHITECTURE.md](partA/ARCHITECTURE.md) | System architecture |
| [partB/README.md](partB/README.md) | Build phase overview |
| [partB/package.json](partB/package.json) | Dependencies |
| [partC/AI-USAGE-REPORT.md](partC/AI-USAGE-REPORT.md) | AI reflection (1500+ words) |
| [partC/SELF-EVALUATION.md](partC/SELF-EVALUATION.md) | Self assessment |

---

## 📧 Contact & Support

**Course:** F.CSM311 — AI-Assisted Software Construction  
**Instructor:** Агвааны ОТГОНБАЯР  
**Email:** otgonbayar.a@must.edu.mn

---

**Last Updated:** May 6, 2026  
**Status:** In Development (Phase B)
