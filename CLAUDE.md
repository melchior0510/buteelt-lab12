# CLAUDE.md — Mini Library System

## Төслийн тойм
Node.js + Express + SQLite-д суурилсан номын сангийн удирдлагын REST API.

---

## Build & Run командууд

```bash
# Суулгах
cd partB && npm install

# Ажиллуулах (development)
npm run dev

# Ажиллуулах (production)
npm start

# Тест ажиллуулах
npm test

# Тестийн coverage
npm run test:coverage

# Linting
npm run lint
```

---

## Folder бүтэц

```
partB/
├── src/
│   ├── app.js          # Express app (middleware, routes)
│   ├── database.js     # SQLite setup & schema
│   ├── routes/         # HTTP handlers (얇은 layer)
│   └── services/       # Business logic (DB query эндэ)
├── tests/              # Jest тестүүд
└── public/             # Static frontend
```

---

## Coding Conventions

- **Style**: ES Modules (`import/export`), async/await
- **Нэршил**: camelCase хувьсагч, PascalCase класс, kebab-case файл
- **Error handling**: try/catch бүх async функцэд, `next(err)` Express-д дамжуулах
- **Response format**:
  ```json
  { "data": ..., "message": "...", "error": null }
  ```
- **HTTP status**: 200 OK, 201 Created, 400 Bad Request, 404 Not Found, 409 Conflict, 500 Internal Server Error
- **Commit**: Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `chore:`)

---

## No-Go Zones 🚫

- `eval()` болон `Function()` ашиглахгүй
- SQL-д string concatenation хийхгүй — параметр ашиглах: `db.prepare("SELECT * FROM books WHERE id = ?").get(id)`
- `console.log`-г production код дотор үлдээхгүй — logger ашиглах
- `node_modules/` commit хийхгүй
- `.env` файлыг commit хийхгүй — `.env.example` үүсгэх
- `*` wildcard CORS зөвшөөрөхгүй — origin тодорхой зааж өгөх
- Шууд `req.body`-г DB-д оруулахгүй — validate хийсний дараа

---

## AI Ашиглалтын Дүрэм

- AI үүсгэсэн кодыг шууд commit хийхгүй — review хийсний дараа
- Security-тай холбоотой кодыг (input validation, SQL query) ЗААВАЛ хүний нүдээр шалгах
- Commit body-д `Co-Authored-By: Claude <noreply@anthropic.com>` зарлах

---

## Тест Конвенц

- Файл нэр: `*.test.js`
- Framework: Jest + Supertest
- Бүтэц: describe → it, `it('should ...')` хэлбэр
- Happy path + edge case + error case тус бүрд тест байх

---

## Database Schema товч

```sql
CREATE TABLE books (id, isbn, title, author, category, total_copies, available_copies, created_at);
CREATE TABLE members (id, name, email, phone, joined_at);
CREATE TABLE loans (id, book_id, member_id, loan_date, due_date, return_date, status);
```
