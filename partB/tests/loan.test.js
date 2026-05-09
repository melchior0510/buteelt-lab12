// tests/loan.test.js
// Unit Tests for Loan Management

import request from 'supertest';
import app from '../src/app.js';
import { initDatabase } from '../src/database.js';

describe('Loan Routes', () => {
  let bookId;
  let memberId;

  beforeAll(async () => {
    initDatabase();

    // Create test book
    const bookRes = await request(app)
      .post('/api/books')
      .send({
        isbn: '978-0-13-468599-1',
        title: 'Clean Architecture',
        author: 'Robert C. Martin',
        total_copies: 2
      });
    bookId = bookRes.body.data.id;

    // Create test member
    const memberRes = await request(app)
      .post('/api/members')
      .send({
        name: 'Library User',
        email: 'user@library.com'
      });
    memberId = memberRes.body.data.id;
  });

  describe('POST /api/loans', () => {
    it('should create a loan for available book', async () => {
      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + 14);

      const res = await request(app)
        .post('/api/loans')
        .send({
          book_id: bookId,
          member_id: memberId,
          due_date: dueDate.toISOString()
        });

      expect(res.status).toBe(201);
      expect(res.body.data.status).toBe('active');
    });

    it('should return 400 with missing required fields', async () => {
      const res = await request(app)
        .post('/api/loans')
        .send({ book_id: bookId });

      expect(res.status).toBe(400);
    });
  });

  describe('PUT /api/loans/:id/return', () => {
    it('should mark loan as returned', async () => {
      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + 14);

      const loanRes = await request(app)
        .post('/api/loans')
        .send({
          book_id: bookId,
          member_id: memberId,
          due_date: dueDate.toISOString()
        });

      const loanId = loanRes.body.data.id;
      const res = await request(app)
        .put(`/api/loans/${loanId}/return`)
        .send();

      expect(res.status).toBe(200);
      expect(res.body.data.status).toBe('returned');
      expect(res.body.data.return_date).toBeTruthy();
    });
  });
});
