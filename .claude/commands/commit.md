# /commit Command

Generate Conventional Commits format commit messages.

## Purpose
Enforce Conventional Commits (feat:, fix:, docs:, test:, refactor:, chore:)

## Usage
```
@Claude /commit [type] [scope] [description]
```

## Format
```
<type>(<scope>): <subject>

<body>

<footer>
```

## Types
- **feat:** New feature
- **fix:** Bug fix
- **docs:** Documentation only
- **test:** Test files
- **refactor:** Code refactoring (no behavior change)
- **chore:** Build, deps, CI/CD
- **style:** Formatting (Prettier, linter)
- **perf:** Performance improvement

## Examples

### Feature commit
```
/commit feat(books) add search and category filter

Implement getAllBooks with search term and category filtering.
Supports case-insensitive search on title and author fields.

Closes #15
```

Result:
```
feat(books): add search and category filter

Implement getAllBooks with search term and category filtering.
Supports case-insensitive search on title and author fields.

Closes #15
```

### Fix commit (with AI co-author)
```
/commit fix(loans) prevent negative available_copies

Added validation in incrementAvailable() to check bounds.

Co-Authored-By: Claude <noreply@anthropic.com>
```

## Rules
- ≥15 commits required
- ≥5 different days (no rushing)
- AI-assisted commits **must** disclose: `Co-Authored-By: Claude <noreply@anthropic.com>`
- Be specific (not "update code", but "add input validation")
