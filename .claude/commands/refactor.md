# /refactor Command

Code refactoring following design patterns and best practices.

## Purpose
Refactor code using Lec07 patterns: Factory, Strategy, Observer, Dependency Injection

## Usage
```
@Claude /refactor <file_path> [--pattern]
```

## Common Patterns

### 1. Dependency Injection
**Before:**
```javascript
export function getBooks() {
  const db = new Database('./library.db');
  return db.query('SELECT * FROM books');
}
```

**After:**
```javascript
export function getAllBooks(db) {
  return db.prepare('SELECT * FROM books').all();
}
```

### 2. Factory Pattern
**Before:**
```javascript
const loan = {
  id: 1,
  status: 'active',
  dueDatePassed: () => new Date() > loan.due_date
};
```

**After:**
```javascript
function createLoan(bookId, memberId, dueDate) {
  return {
    id: generateId(),
    bookId,
    memberId,
    dueDate,
    status: 'active',
    isOverdue: () => new Date() > dueDate
  };
}
```

### 3. Strategy Pattern
**Before:**
```javascript
if (filterType === 'byCategory') {
  return books.filter(b => b.category === cat);
} else if (filterType === 'byAuthor') {
  return books.filter(b => b.author === author);
}
```

**After:**
```javascript
const strategies = {
  byCategory: (books, cat) => books.filter(b => b.category === cat),
  byAuthor: (books, author) => books.filter(b => b.author === author)
};

function filterBooks(books, strategy, criterion) {
  return strategies[strategy](books, criterion);
}
```

## When to Refactor
- ✅ Code duplication (DRY principle)
- ✅ Functions too long (>20 lines)
- ✅ Hard to test
- ✅ Tight coupling (difficult to change)
- ❌ "Not broken, don't fix it" — avoid premature refactoring

## Reference
- Lec07: Design Patterns
- Clean Code: Robert C. Martin
