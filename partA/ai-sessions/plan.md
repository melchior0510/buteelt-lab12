# AI Planning Session — Mini Library Architecture

**Date:** May 6, 2026  
**Duration:** ~30 min  
**AI Model:** Claude Haiku  

## Conversation Summary

### Topic 1: Stack Selection
**Question:** 3 stack-ийг (Node.js, Python, Java) харьцуулж, жижиг төслүүдийн хувьд сайн сонголтыг сонго.

**AI Response:**
- Node.js + Express: Хөгжүүлэх хурдан, npm ecosystem сайн, SQLite үлээлт хэрэггүй
- Python + Flask: Clean syntax гэхдээ PostgreSQL суулгалт хэрэгтэй
- Java + Spring: Scalable гэхдээ Micro-project-ийн хувьд overkill

**Decision:** Node.js + Express + SQLite сонгосон

### Topic 2: Database Schema
**Question:** Books, Members, Loans таблицыг дизайн.

**AI Response:**
```sql
CREATE TABLE books (
  id INTEGER PRIMARY KEY,
  isbn TEXT UNIQUE,
  title TEXT NOT NULL,
  author TEXT,
  category TEXT,
  total_copies INTEGER DEFAULT 1,
  available_copies INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE members (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE,
  phone TEXT,
  joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE loans (
  id INTEGER PRIMARY KEY,
  book_id INTEGER NOT NULL,
  member_id INTEGER NOT NULL,
  loan_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  due_date TIMESTAMP,
  return_date TIMESTAMP,
  status TEXT DEFAULT 'active', -- 'active', 'returned', 'overdue'
  FOREIGN KEY(book_id) REFERENCES books(id),
  FOREIGN KEY(member_id) REFERENCES members(id)
);
```

### Topic 3: Folder Structure
**Question:** partB/ folder бүтцийг дизайн.

**AI Response:**
```
partB/
├── src/
│   ├── app.js                 # Express app
│   ├── database.js            # SQLite setup
│   ├── routes/                # HTTP endpoints
│   │   ├── books.js
│   │   ├── members.js
│   │   └── loans.js
│   └── services/              # Business logic
│       ├── bookService.js
│       ├── memberService.js
│       └── loanService.js
├── tests/                     # Jest tests
├── public/                    # Static HTML/CSS
├── package.json
└── .env.example
```

## Key Takeaways
✅ Node.js + Express хэмжээг оновчтой  
✅ SQLite үлээлт хэрэггүй = development хялбар  
✅ Services layer → Business logic тусаатай  
✅ CLAUDE.md нь conventions хэмжээ  

## Next Steps
- Б хэсэг: 3-5 feature implement
- Custom slash commands үүсгэх
- Unit tests ≥10
