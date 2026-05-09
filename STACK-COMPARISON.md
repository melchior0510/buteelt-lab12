# Stack Харьцуулалт

> AI-тай хийсэн харьцуулалтын товч (plan.md-д дэлгэрэнгүй)

## Харьцуулсан 3 Stack

| Шалгуур | Stack 1: Node.js + Express | Stack 2: Python + FastAPI | Stack 3: Deno + Oak |
|---------|---------------------------|--------------------------|---------------------|
| **Хэл** | JavaScript | Python | TypeScript (Deno) |
| **Framework** | Express.js | FastAPI | Oak |
| **DB** | better-sqlite3 | sqlite3 / SQLAlchemy | sqlite (deno) |
| **Test** | Jest | pytest | Deno test |
| **OpenAPI auto-gen** | swagger-jsdoc | ✅ Built-in | deno-openapi |
| **Хурд (dev)** | Хурдан | Хурдан | Удаан (ecosystem бага) |
| **npm ecosystem** | ✅ Том | ✅ Том | ⚠️ Бага |
| **Курсэд үзсэн эсэх** | ✅ Тийм | ⚠️ Зарим | ❌ Үгүй |
| **Boilerplate** | Бага | Маш бага | Дунд |
| **Type safety** | ⚠️ JSDoc-оор | ⚠️ Pydantic | ✅ Native TS |

## Сонгосон Stack: **Node.js + Express + SQLite**

### Шалтгаан
1. **Танил технологи** — курсийн туршид JavaScript ашигласан тул дутагдал бага
2. **npm ecosystem** — хэрэгтэй бүх package (jest, supertest, better-sqlite3, swagger-jsdoc) бэлэн байдаг
3. **Express нь хялбар** — routing, middleware тодорхой бөгөөд суралцахад хялбар
4. **SQLite** — нэмэлт суулгалтгүй, файл дээр суурилсан, жижиг проектэд тохиромжтой
5. **AI дэмжлэг** — Claude Express/Node-ийн pattern-уудыг сайн мэддэг, hallucination бага

### Stack 2 (FastAPI) татгалзсан шалтгаан
- Python environment setup нь илүү нарийн (venv, pip)
- Курсийн туршид JavaScript голлон ашигласан

### Stack 3 (Deno) татгалзсан шалтгаан
- Ecosystem нь залуу, npm package-уудтай нийцэх асуудал бий
- Курсийн туршид огт ашиглагдаагүй
