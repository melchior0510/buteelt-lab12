# AI Session #1: Feature Implementation — Book Search

**Date:** May 6, 2026  
**Duration:** ~25 min  
**Task:** Implement book search and category filter

## Conversation

### Q: How to add search functionality to getAllBooks()?
**Answer:**
```javascript
export function getAllBooks({ search = '', category = '' } = {}) {
  const db = getDatabase();
  let query = 'SELECT * FROM books WHERE 1=1';
  const params = [];

  if (search) {
    query += ' AND (title LIKE ? OR author LIKE ?)';
    params.push(`%${search}%`, `%${search}%`);
  }

  if (category) {
    query += ' AND category = ?';
    params.push(category);
  }

  return db.prepare(query).all(...params);
}
```

**Key Points:**
- Uses LIKE for case-insensitive search
- Parameterized queries (safe from SQL injection)
- Optional filters (search and category)

### Q: What about edge cases (NULL categories, empty strings)?
**Answer:**
- NULL categories would be grouped together in GROUP BY
- Empty string search should return all (handled by `if (search)`)
- But we should add validation to prevent 100MB+ title submissions

**Fix Applied:**
Added length validation in route handler before calling service

### Q: Should we add pagination for large result sets?
**Answer:**
Not required for this micro-project, but recommended pattern:
```javascript
export function getAllBooks({ search = '', category = '', limit = 50, offset = 0 } = {}) {
  // ... add LIMIT ? OFFSET ? to query
}
```

## Outcome
✅ Book search implemented with parameterized queries  
✅ Category filter works  
⚠️ Future: Add pagination for production  

## AI Reliability
- SQL syntax correct
- Security best practices followed
- Edge cases identified (though not all fixed)
