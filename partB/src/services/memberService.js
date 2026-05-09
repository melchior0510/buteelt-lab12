// src/services/memberService.js
// Member Business Logic

import { getDatabase } from '../database.js';

export function getAllMembers({ search = '' } = {}) {
  const db = getDatabase();
  
  if (search) {
    return db.prepare(`
      SELECT * FROM members
      WHERE name LIKE ? OR email LIKE ?
      ORDER BY joined_at DESC
    `).all(`%${search}%`, `%${search}%`);
  }

  return db.prepare('SELECT * FROM members ORDER BY joined_at DESC').all();
}

export function getMemberById(id) {
  const db = getDatabase();
  return db.prepare('SELECT * FROM members WHERE id = ?').get(id);
}

export function createMember({ name, email, phone = null }) {
  const db = getDatabase();
  const stmt = db.prepare(`
    INSERT INTO members (name, email, phone)
    VALUES (?, ?, ?)
  `);
  
  const result = stmt.run(name, email, phone);
  return getMemberById(result.lastInsertRowid);
}

export function updateMember(id, { name, email, phone }) {
  const db = getDatabase();
  const current = getMemberById(id);
  if (!current) return null;

  const stmt = db.prepare(`
    UPDATE members
    SET name = ?, email = ?, phone = ?
    WHERE id = ?
  `);
  
  stmt.run(
    name || current.name,
    email || current.email,
    phone !== undefined ? phone : current.phone,
    id
  );
  
  return getMemberById(id);
}

export function deleteMember(id) {
  const db = getDatabase();
  const member = getMemberById(id);
  if (!member) return null;

  db.prepare('DELETE FROM members WHERE id = ?').run(id);
  return true;
}
