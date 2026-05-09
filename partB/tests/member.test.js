// tests/member.test.js
// Unit Tests for Member Management

import request from 'supertest';
import app from '../src/app.js';
import { initDatabase } from '../src/database.js';

describe('Member Routes', () => {
  beforeAll(() => {
    initDatabase();
  });

  describe('POST /api/members', () => {
    it('should create a new member with valid data', async () => {
      const newMember = {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '7011234567'
      };

      const res = await request(app)
        .post('/api/members')
        .send(newMember);

      expect(res.status).toBe(201);
      expect(res.body.data.name).toBe('John Doe');
      expect(res.body.data.email).toBe('john@example.com');
    });

    it('should return 400 when required fields are missing', async () => {
      const res = await request(app)
        .post('/api/members')
        .send({ name: 'Jane' });

      expect(res.status).toBe(400);
    });

    it('should return 409 for duplicate email', async () => {
      const member = {
        name: 'Test User',
        email: 'test@example.com'
      };

      await request(app).post('/api/members').send(member);
      const res = await request(app).post('/api/members').send(member);

      expect(res.status).toBe(409);
    });
  });

  describe('GET /api/members/:id', () => {
    it('should retrieve a member by id', async () => {
      const createRes = await request(app)
        .post('/api/members')
        .send({
          name: 'Alice Smith',
          email: 'alice@example.com'
        });

      const memberId = createRes.body.data.id;
      const res = await request(app).get(`/api/members/${memberId}`);

      expect(res.status).toBe(200);
      expect(res.body.data.name).toBe('Alice Smith');
    });

    it('should return 404 for non-existent member', async () => {
      const res = await request(app).get('/api/members/99999');
      expect(res.status).toBe(404);
    });
  });
});
