# ADR-002: Response Format Standardization

## Status
✅ Accepted

## Context
During Part B (Build), we needed to decide how to format API responses consistently across all endpoints.

## Problem
- Different endpoints might return data in different formats (object vs. array, with/without metadata)
- Clients wouldn't know the structure in advance
- Error responses mixed with success responses without clear distinction

## Options Considered

### 1. Plain JSON (No wrapper) ❌
```json
{
  "id": 1,
  "title": "Clean Code",
  "author": "Robert C. Martin"
}
```
**Pros:** Minimal, REST-compliant  
**Cons:** No room for metadata (pagination, messages), error handling unclear

### 2. Envelope Format ✅ SELECTED
```json
{
  "data": { "id": 1, "title": "Clean Code" },
  "message": "Book retrieved",
  "error": null
}
```
**Pros:**
- Consistent structure across all endpoints
- Clear separation of data vs. metadata
- Easy to add pagination, status info later
- Clients always know the shape

**Cons:** Slightly more verbose

### 3. GraphQL-style ❌
Too complex for a micro-project

## Decision
**Use Envelope Format** for all API responses.

```javascript
// Success
{ "data": {...}, "message": "...", "error": null }

// Error
{ "data": null, "message": "...", "error": "..." }
```

## Implementation
Applied to all route handlers in `src/routes/`:
- `books.js` → res.json({ data: ..., message: "...", error: null })
- `members.js` → Same pattern
- `loans.js` → Same pattern

## Trade-offs
✅ **Consistency:** All endpoints follow same format  
⚠️ **Payload size:** ~10% larger due to wrapper  
✅ **Extensibility:** Easy to add `pagination`, `timestamp`, etc. later

## Consequences
- Frontend developers know exactly what to expect
- Error handling is uniform
- Can add batch operations later without breaking format
