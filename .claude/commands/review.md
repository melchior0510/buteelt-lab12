# /review Command

Review code for security vulnerabilities, robustness, and best practices.

## Purpose
Security + Robustness Review (OWASP Top 10 + Lec12 principles)

## Usage
```
@Claude /review <file_path>
```

## What It Checks
- **SQL Injection:** Parameterized queries, no string concatenation
- **Input Validation:** Required fields, length limits, format validation
- **Error Handling:** Proper try/catch, meaningful error messages
- **Authentication/Auth:** If applicable (not in this project)
- **Resource Limits:** Prevent abuse (batch limits, rate limiting)
- **Dependency Security:** Known vulnerabilities in packages
- **Data Protection:** No sensitive data in logs
- **CORS Security:** Proper origin restrictions

## Example Output
```
✅ SQL queries use parameterized statements
⚠️ Missing input length validation on title field
❌ Error message exposes internal file path
```

## Implementation Notes
- Review should be **skeptical** — assume AI code needs scrutiny
- Check OWASP Top 10 for web application security
- Reference Lec12 robustness patterns
