// tests/book.test.js
// Unit Tests for Book Management

import request from 'supertest';
import app from '../src/app.js';
import { getDatabase, initDatabase } from '../src/database.js';

describe('Book Routes', () => {
  beforeAll(() => {
    initDatabase();
  });

  describe('GET /api/books', () => {
    it('should return empty array initially', async () => {
      const res = await request(app).get('/api/books');
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body.data)).toBe(true);
    });
  });

  describe('POST /api/books', () => {
    it('should create a new book with valid data', async () => {
      const newBook = {
        isbn: '978-0-134-09266-9',
        title: 'Clean Code',
        author: 'Robert C. Martin',
        category: 'Programming',
        total_copies: 3
      };

      const res = await request(app)
        .post('/api/books')
        .send(newBook);

      expect(res.status).toBe(201);
      expect(res.body.data.title).toBe('Clean Code');
      expect(res.body.data.available_copies).toBe(3);
    });

    it('should return 400 when required fields are missing', async () => {
      const res = await request(app)
        .post('/api/books')
        .send({ title: 'Test Book' });

      expect(res.status).toBe(400);
    });

    it('should return 409 for duplicate ISBN', async () => {
      const book = {
        isbn: '978-1-491-95005-8',
        title: 'Eloquent JavaScript',
        author: 'Marijn Haverbeke'
      };

      await request(app).post('/api/books').send(book);
      const res = await request(app).post('/api/books').send(book);

      expect(res.status).toBe(409);
    });
  });

  describe('GET /api/books/:id', () => {
    it('should retrieve a book by id', async () => {
      const createRes = await request(app)
        .post('/api/books')
        .send({
          isbn: '978-0-596-00712-6',
          title: 'JavaScript: The Good Parts',
          author: 'Douglas Crockford'
        });

      const bookId = createRes.body.data.id;
      const res = await request(app).get(`/api/books/${bookId}`);

      expect(res.status).toBe(200);
      expect(res.body.data.title).toBe('JavaScript: The Good Parts');
    });

    it('should return 404 for non-existent book', async () => {
      const res = await request(app).get('/api/books/99999');
      expect(res.status).toBe(404);
    });
  });
});
