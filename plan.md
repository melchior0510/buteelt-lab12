# AI Planning Session Log — plan.md

**Огноо**: 2025-01-01  
**Хэрэгсэл**: Claude (claude.ai)  
**Зорилго**: Mini Library системийн архитектур, stack сонголт, folder бүтэц тогтоох

---

## Session 1: Stack харьцуулалт

**Асуулт (хэрэглэгч)**:
> Номын сангийн REST API хийхэд Node.js+Express, Python+FastAPI, Deno+Oak-аас аль нь тохиромжтой вэ? Харьцуулж өг.

**Claude хариу (товч)**:
- Node.js+Express: Том ecosystem, танил JS, SQLite-тэй хялбар. Сул тал: type safety байхгүй.
- FastAPI: Auto OpenAPI gen, Pydantic validation давуу. Сул тал: Python env setup.
- Deno+Oak: Modern, secure by default. Сул тал: ecosystem залуу, npm нийцэл бага.

**Шийдвэр**: Node.js+Express сонгов — танил технологи, том ecosystem, AI дэмжлэг сайн.

---

## Session 2: Database schema тогтоох

**Асуулт (хэрэглэгч)**:
> Mini library-д books, members, loans хэрэгтэй. Schema яаж зохиох вэ?

**Claude хариу (товч)**:
```sql
-- books: id, isbn, title, author, category, total_copies, available_copies, created_at
-- members: id, name, email, phone, joined_at  
-- loans: id, book_id(FK), member_id(FK), loan_date, due_date, return_date, status
```
available_copies нь total_copies-аас зээлийн тоог хасаж тооцно гэж санал болгов.

**Шалгасан**: available_copies-ийг тусад нь хадгалах нь consistency асуудал үүсгэж болзошгүй.  
**Шийдэл**: Trigger эсвэл service layer-д шинэчлэнэ — зөв хандлага.

---

## Session 3: Folder бүтэц, CLAUDE.md

**Асуулт (хэрэглэгч)**:
> Express проектийн folder бүтэц, CLAUDE.md-д юу оруулах вэ?

**Claude хариу (товч)**:
- `routes/` —얇은 HTTP layer, `services/` — бизнес логик гэж салгах MVC хандлага санал болгов
- CLAUDE.md-д: build commands, no-go zones (eval, SQL injection, console.log), commit convention

**Анхааруулга олдсон**: Claude `app.use(cors())` wildcard CORS санал болгосон.  
→ **Засав**: `CLAUDE.md`-д "No-Go Zones"-д wildcard CORS хориглосон.

---

## Ерөнхий дүгнэлт

| Зүйл | AI хийсэн | Өөрөө шийдсэн |
|------|-----------|---------------|
| Stack харьцуулалт | ✅ | |
| Schema draft | ✅ | |
| Folder бүтэц | ✅ | |
| Stack эцсийн сонголт | | ✅ |
| No-go zones тодорхойлох | | ✅ |
| Wildcard CORS засах | | ✅ |
