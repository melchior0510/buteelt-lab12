# ADR-001: Technology Stack Selection for Mini Library

## Status
✅ Accepted

## Context
Mini Library систем нь жижиг номын сангийн управлалтын REST API юм. 
Нэг сегментээр үүсэх ёстой бөгөөд хөгжүүлэх хурдан байх ёстой.

## Харьцуулсан Sstack-үүд

### 1. Node.js + Express + SQLite ✅ SELECTED
**Давуу талууд:**
- JavaScript нэг хэлээр full-stack (front + back)
- SQLite нь үлээлтийн хэрэгсэл шаарддаггүй
- npm ecosystem багатай бөгөөд нийтлэг
- Хөгжүүлэх хурд өндөр (CRUD шуурхай)

**Сул талууд:**
- Өндөр нагтаалтын системд сул
- Scalability хязгаарлагдмал

### 2. Python + Flask + PostgreSQL
**Давуу талууд:**
- Clean syntax, хөгжүүлэх хурд маш сайн
- PostgreSQL хүчтэй сонирхогч нь үйлдэл

**Сул талууд:**
- PostgreSQL сервер суулгах хэрэгтэй (development төвөгтөй)
- Микро-төслүүдийн хувьд хэт их

### 3. Java + Spring Boot + PostgreSQL
**Давуу талууд:**
- Enterprise-grade, масштабтай
- Type-safe, compile-time checking

**Сул талууд:**
- Learning curve өндөр
- Setup төвөгтөй
- Жижиг төслүүдийн хувьд буруу overkill

## Decision
**Node.js + Express + SQLite** сонгоно.

## Reasoning
- Mini Library нь жижиг төслийг юу байх ёстойг заадаг
- SQLite нь development хөгжүүлэлтийг төвөгтөй болгодоггүй  
- JavaScript full-stack нь ES Modules, async/await синтактикийн сайн байдал
- Бие даалт 11-ийн өргөтгөл → code reuse хийсэн шаарддаг

## Consequences
✅ Хөгжүүлэх хурд эргүүлэгдэнэ  
⚠️ Production scaling хэрэгсэл гараа (бүгдэнд MySQL)  
✅ npm packages-үүдийн эмхэтгэл сонирхогч  

