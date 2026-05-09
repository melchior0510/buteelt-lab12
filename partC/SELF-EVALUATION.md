# Self-Evaluation — Mini Library Project

## Question 1: Can you explain and recreate this code if there was an exam today?

**Answer:** **Partially — ~70% confident**

### What I could recreate:
✅ Database schema design (tables, relationships, constraints)  
✅ Route handler structure (GET, POST, PUT, DELETE patterns)  
✅ Service layer organization and CRUD operations  
✅ Error handling with try/catch and status codes  
✅ Test structure with Jest + Supertest  

### What I'd need to reference:
⚠️ **Exact SQLite syntax** for complex queries (GROUP BY, aggregates)  
⚠️ **better-sqlite3 API details** (how to execute prepared statements)  
⚠️ **Supertest assertion syntax** for specific edge cases  
⚠️ **Express middleware chaining** for complex pipelines  

### Honest Assessment:
I understand the **concepts** (layered architecture, separation of concerns, parameterized queries) very well. But for **production code**, I'd want to reference the SQLite docs for the exact syntax. This is normal—the skill is knowing what to look up, not memorizing API details.

**Grade: 7/10** — Could teach someone the architecture, but would need reference materials for exact implementations.

---

## Question 2: What would you do differently if you built it again?

**Answer:**

### 1. **Start with API contract (OpenAPI spec) first**
Instead of writing code first, I'd write the API specification:
```yaml
/api/books:
  GET: returns [Book]
  POST: creates Book
/api/books/{id}:
  GET: returns Book
  PUT: updates Book
  DELETE: deletes Book
```
This gives me a clear contract before coding.

### 2. **Reverse-engineer from tests**
Write test cases *before* implementation:
- Test names describe expected behavior
- Tests are the spec
- Implementation fills the tests

Example:
```javascript
it('should prevent borrowing more copies than available', () => {
  // This test would drive the decrementAvailable logic
});
```

### 3. **Separate validation into dedicated layer**
I put some validation in routes, some in services. Next time:
```
routes/ → validate input shape
services/ → validate business rules
database/ → validate constraints
```

### 4. **Use TypeScript instead of plain JavaScript**
The lack of type checking meant:
- No IDE autocompletion for service functions
- Had to test to catch typos
- Would catch hallucination bugs earlier (e.g., missing imports)

### 5. **Better error handling granularity**
Instead of generic `500` errors, distinguish:
- `400` Bad Request (client error)
- `409` Conflict (resource already exists)
- `422` Unprocessable Entity (validation failed)
- `500` Server Error

### 6. **Data normalization**
Add migrations/versioning for schema changes from the start.

---

## Question 3: What did you learn from this experience?

**Answer:**

### 1. **AI is a tool, not a replacement**
- AI excels at **patterns and boilerplate**
- I must own **architecture and security decisions**
- "Verify, don't trust" isn't paranoia—it's necessary

### 2. **Hallucination is predictable**
AI makes specific types of mistakes:
- Missing context (imports, full dependencies)
- Incomplete logic (NULL handling, edge cases)
- Copy-paste errors (wrong variable names)

I can now **scan for these patterns** instead of being surprised.

### 3. **Structure precedes speed**
Taking 30 minutes to design the folder structure and ADR first saved hours of refactoring. AI can generate code fast, but only if you know what code you want.

### 4. **Testing is the real verification**
I caught more AI hallucinations through testing than code review. Tests are the truth—code is the suspect.

### 5. **Small decisions compound**
The "response envelope format" decision (ADR-002) seems minor, but it prevented inconsistency across 3 route files. Early design decisions reduce technical debt.

### 6. **Skill atrophy is real, but preventable**
- By writing route handlers *before* asking AI, I learned the pattern
- By manually testing the API, I understood the flow
- **Deliberate non-AI work** prevents skill loss

### 7. **Communication with AI matters**
When I was vague ("make the loan system"), AI guessed.  
When I was specific ("create endpoint POST /api/loans with these fields"), AI delivered.

The skill is writing good prompts, not just reading code.

---

## Overall Reflection

**If I had to grade myself on this project:**

| Skill | Grade | Evidence |
|-------|-------|----------|
| Architecture | A | Clean layers, good separation of concerns |
| Security | B+ | Caught SQL injection risk, but weak input validation |
| Testing | A- | Good coverage, minor gaps |
| Code Quality | B | Some repetition, but readable and maintainable |
| AI Collaboration | B+ | Caught hallucinations, but slow at first |
| Learning | A | Understand the system, know what to improve next time |

**Bottom line:** I built a working system, learned how AI fits into the workflow, and would approach the next project more strategically. The code is 70% production-ready (needs auth, input validation, error logging before deployment).

