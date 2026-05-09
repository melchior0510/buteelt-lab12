# Architecture — Mini Library System

## Системийн тойм

```mermaid
graph TB
    Client["🌐 Browser / API Client"]

    subgraph API["Express.js REST API"]
        BR["Book Router\n/api/books"]
        MR["Member Router\n/api/members"]
        LR["Loan Router\n/api/loans"]
        DASH["Dashboard Router\n/api/dashboard"]
    end

    subgraph Services["Service Layer"]
        BS["BookService"]
        MS["MemberService"]
        LS["LoanService"]
    end

    subgraph Data["Data Layer"]
        DB["SQLite Database\n(better-sqlite3)"]
    end

    Client --> BR & MR & LR & DASH
    BR --> BS
    MR --> MS
    LR --> LS
    DASH --> BS & MS & LS
    BS & MS & LS --> DB
```

## Өгөгдлийн загвар (ERD)

```mermaid
erDiagram
    BOOKS {
        integer id PK
        string isbn
        string title
        string author
        string category
        integer total_copies
        integer available_copies
        datetime created_at
    }

    MEMBERS {
        integer id PK
        string name
        string email
        string phone
        datetime joined_at
    }

    LOANS {
        integer id PK
        integer book_id FK
        integer member_id FK
        datetime loan_date
        datetime due_date
        datetime return_date
        string status
    }

    BOOKS ||--o{ LOANS : "зээлүүлнэ"
    MEMBERS ||--o{ LOANS : "зээлнэ"
```

## API урсгал (Loan flow)

```mermaid
sequenceDiagram
    participant C as Client
    participant LR as LoanRouter
    participant LS as LoanService
    participant BS as BookService
    participant DB as SQLite

    C->>LR: POST /api/loans
    LR->>LS: createLoan(bookId, memberId)
    LS->>BS: checkAvailability(bookId)
    BS->>DB: SELECT available_copies
    DB-->>BS: copies count
    BS-->>LS: isAvailable: true/false
    alt available
        LS->>DB: INSERT loan
        LS->>DB: UPDATE books SET available_copies - 1
        LS-->>LR: loan object
        LR-->>C: 201 Created
    else not available
        LS-->>LR: Error
        LR-->>C: 409 Conflict
    end
```

## Folder бүтэц

```
partB/
├── src/
│   ├── app.js              # Express app setup
│   ├── database.js         # SQLite connection & migrations
│   ├── routes/
│   │   ├── books.js
│   │   ├── members.js
│   │   ├── loans.js
│   │   └── dashboard.js
│   └── services/
│       ├── bookService.js
│       ├── memberService.js
│       └── loanService.js
├── tests/
│   ├── books.test.js
│   ├── members.test.js
│   └── loans.test.js
├── public/
│   └── index.html          # Minimal frontend
└── openapi.yaml
```

## Module тайлбар

| Module | Үүрэг |
|--------|-------|
| `app.js` | Express server, middleware, route бүртгэл |
| `database.js` | SQLite холболт, schema migration |
| `routes/*.js` | HTTP endpoint handler |
| `services/*.js` | Бизнесийн логик, DB query |
| `tests/*.js` | Jest unit тест |
