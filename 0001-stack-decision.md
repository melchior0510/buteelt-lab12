# ADR-001: Stack сонголт — Node.js + Express + SQLite

**Огноо**: 2025-01-01  
**Статус**: Accepted  
**Шийдвэр гаргагч**: [Таны нэр] + Claude (AI assistant)

---

## Нөхцөл байдал (Context)

Mini Library системийг хэрэгжүүлэхийн тулд backend stack сонгох шаардлагатай болов.
Гол шаардлагууд:
- REST API + жижиг frontend
- Хялбар суулгалт (нэмэлт server шаардлагагүй)
- Курсийн явцад судалсан технологи
- AI (Claude) сайн дэмжлэгтэй байх

## Авч үзсэн сонголтууд

1. **Node.js + Express + SQLite** (сонгогдсон)
2. **Python + FastAPI + SQLite**
3. **Deno + Oak + SQLite**

## Шийдвэр (Decision)

**Node.js + Express + SQLite** ашиглана.

## Үндэслэл (Rationale)

**Давуу талууд:**
- JavaScript нь курсийн туршид ашигласан тул syntax танил
- Express framework нь тодорхой, middleware pattern ойлгомжтой
- `better-sqlite3` нь synchronous API-тай тул async complexity бага
- Jest + Supertest нь API тест хийхэд хамгийн баримтжуулагдсан хослол
- npm registry дэх package-уудын тоо хамгийн их
- Claude Code нь Node.js/Express pattern-уудыг хамгийн сайн мэддэг

**Сул талууд / Хүлээн зөвшөөрсөн эрсдэл:**
- Type safety байхгүй (FastAPI-ийн Pydantic-тай харьцуулахад)
- Production-д SQLite хязгаарлагдмал (concurrent write)
  → Жижиг проектэд хүрэлцэнэ, шаардлага хэтрэвэл PostgreSQL-рүү шилжих боломжтой

## Үр дагавар (Consequences)

- `partB/` доторх бүх код JavaScript (ES Modules)
- Мэдээллийн сан нь `library.db` нэртэй SQLite файл
- Тест framework: Jest, integration тест: Supertest
- OpenAPI spec: `swagger-jsdoc` + `swagger-ui-express`
- Stack өөрчлөлт шаардлагатай бол ADR-003 үүсгэнэ
