# /test Command

Generate or review unit tests following the testing pyramid.

## Purpose
Testing Pyramid: Health checks → CRUD operations → Edge cases

## Usage
```
@Claude /test <file_path> [--generate] [--review]
```

## What It Does

### Generate Mode (`--generate`)
```
@Claude /test src/services/bookService.js --generate
```
Creates test file with:
- Happy path tests
- Edge case tests
- Error handling tests
- Jest + Supertest syntax

### Review Mode (`--review`)
```
@Claude /test tests/book.test.js --review
```
Checks:
- ✅ All functions have tests
- ✅ Edge cases covered (NULL, empty string, boundary values)
- ✅ Error cases tested
- ✅ Assertions are specific (not vague)
- ⚠️ Coverage gaps identified

## Test Structure Required
```javascript
describe('Feature', () => {
  describe('Happy Path', () => {
    it('should succeed with valid input', () => {});
  });

  describe('Edge Cases', () => {
    it('should handle NULL safely', () => {});
    it('should handle empty string', () => {});
  });

  describe('Error Cases', () => {
    it('should reject invalid input', () => {});
  });
});
```

## Coverage Goals
- Unit tests: ≥10 (required)
- Coverage: ≥70% of lines touched
- Each function: ≥2 test cases minimum
