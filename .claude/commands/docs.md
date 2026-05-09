# /docs Command

Generate JSDoc comments and README sections.

## Purpose
Documentation generation: JSDoc + README updates

## Usage
```
@Claude /docs <file_path> [--jsdoc] [--readme]
```

## What It Does

### JSDoc Mode (`--jsdoc`)
```
@Claude /docs src/services/bookService.js --jsdoc
```

Generates JSDoc for all functions:
```javascript
/**
 * Retrieves all books with optional search and category filter.
 * @param {Object} options - Query options
 * @param {string} [options.search] - Search term for title/author
 * @param {string} [options.category] - Filter by category
 * @returns {Array<Book>} Array of book objects
 * @throws {Error} If database query fails
 * @example
 * const books = getAllBooks({ search: 'JavaScript', category: 'Programming' });
 */
export function getAllBooks({ search = '', category = '' } = {}) {
  // ...
}
```

### README Mode (`--readme`)
```
@Claude /docs partB --readme
```

Generates/updates README sections:
- Installation
- Usage examples
- API endpoints
- Database schema
- Troubleshooting

## Standards
- Use /** */ for multi-line comments
- Include @param, @returns, @throws
- Add @example for public functions
- Keep descriptions under 100 chars
