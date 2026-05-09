# /security Command

OWASP Top 10 security audit and vulnerability scanning.

## Purpose
Security scanning: vulnerability detection + compliance check

## Usage
```
@Claude /security [--scan] [--audit] [--dependencies]
```

## What It Checks

### General Scan (`--scan`)
```
@Claude /security --scan
```

- ❌ SQL Injection
- ❌ Cross-Site Scripting (XSS) — if frontend exists
- ❌ CSRF tokens — if forms exist
- ❌ Sensitive data exposure (passwords in code/logs)
- ❌ Broken authentication/authorization
- ❌ Insecure deserialization
- ❌ Using components with known vulnerabilities

### Audit Mode (`--audit`)
```
@Claude /security --audit src/routes/books.js
```

Detailed line-by-line security review:
```
Line 45: ✅ Safe — SELECT uses ? placeholder
Line 52: ⚠️ Warning — Error message reveals table structure
Line 58: ❌ Critical — No length validation on input
```

### Dependencies Check (`--dependencies`)
```
@Claude /security --dependencies
```

Scan package.json for known CVEs:
```
express@4.18.2 — ✅ No known CVE
sqlite3@5.1.6 — ✅ No known CVE
jest@29.7.0 — ✅ No known CVE
```

## OWASP Top 10 (2023)

1. **Broken Access Control** — Check auth/authorization
2. **Cryptographic Failures** — Check data protection
3. **Injection** — SQL, Command, LDAP injection
4. **Insecure Design** — Threat modeling, secure design patterns
5. **Security Misconfiguration** — Default configs, unnecessary features
6. **Vulnerable Components** — npm audit
7. **Authentication Failures** — Session mgmt, password policies
8. **Data Integrity Failures** — Data validation, serialization
9. **Logging & Monitoring** — Security events logged
10. **SSRF** — Validate external URLs

## Reference
- OWASP Top 10: https://owasp.org/www-project-top-ten/
- CWE/CVE Database: https://cwe.mitre.org/
