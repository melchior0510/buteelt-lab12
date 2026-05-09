// src/services/bookService.js
// Book Business Logic

import { getDatabase } from '../database.js';

export function getAllBooks({ search = '', category = '' } = {}) {
  const db = getDatabase();
  let query = 'SELECT * FROM books WHERE 1=1';
  const params = [];

  if (search) {
    query += ' AND (title LIKE ? OR author LIKE ?)';
    params.push(`%${search}%`, `%${search}%`);
  }

  if (category) {
    query += ' AND category = ?';
    params.push(category);
  }

  return db.prepare(query).all(...params);
}

export function getBookById(id) {
  const db = getDatabase();
  return db.prepare('SELECT * FROM books WHERE id = ?').get(id);
}

export function createBook({ isbn, title, author, category, total_copies }) {
  const db = getDatabase();
  const stmt = db.prepare(`
    INSERT INTO books (isbn, title, author, category, total_copies, available_copies)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  
  const result = stmt.run(isbn, title, author, category, total_copies, total_copies);
  return getBookById(result.lastInsertRowid);
}

export function updateBook(id, { title, author, category, total_copies }) {
  const db = getDatabase();
  const current = getBookById(id);
  if (!current) return null;

  const newTotalCopies = total_copies !== undefined ? total_copies : current.total_copies;
  const currentAvailable = current.available_copies;
  const copiesAdded = newTotalCopies - current.total_copies;
  const newAvailable = currentAvailable + copiesAdded;

  const stmt = db.prepare(`
    UPDATE books
    SET title = ?, author = ?, category = ?, total_copies = ?, available_copies = ?
    WHERE id = ?
  `);
  
  stmt.run(title || current.title, author || current.author, 
           category || current.category, newTotalCopies, newAvailable, id);
  
  return getBookById(id);
}

export function deleteBook(id) {
  const db = getDatabase();
  const book = getBookById(id);
  if (!book) return null;

  db.prepare('DELETE FROM books WHERE id = ?').run(id);
  return true;
}

export function decrementAvailable(bookId) {
  const db = getDatabase();
  const book = getBookById(bookId);
  if (!book || book.available_copies <= 0) return false;

  db.prepare('UPDATE books SET available_copies = available_copies - 1 WHERE id = ?')
    .run(bookId);
  return true;
}

export function incrementAvailable(bookId) {
  const db = getDatabase();
  const book = getBookById(bookId);
  if (!book) return false;

  db.prepare('UPDATE books SET available_copies = available_copies + 1 WHERE id = ?')
    .run(bookId);
  return true;
}
