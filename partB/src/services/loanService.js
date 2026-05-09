// src/services/loanService.js
// Loan Business Logic

import { getDatabase } from '../database.js';
import * as bookService from './bookService.js';

export function getAllLoans({ status = '' } = {}) {
  const db = getDatabase();
  
  if (status) {
    return db.prepare(`
      SELECT * FROM loans
      WHERE status = ?
      ORDER BY loan_date DESC
    `).all(status);
  }

  return db.prepare('SELECT * FROM loans ORDER BY loan_date DESC').all();
}

export function getLoanById(id) {
  const db = getDatabase();
  return db.prepare('SELECT * FROM loans WHERE id = ?').get(id);
}

export function createLoan({ book_id, member_id, due_date }) {
  const db = getDatabase();

  // Check if book exists and is available
  if (!bookService.decrementAvailable(book_id)) {
    throw new Error('Book not available or does not exist');
  }

  const stmt = db.prepare(`
    INSERT INTO loans (book_id, member_id, due_date, status)
    VALUES (?, ?, ?, 'active')
  `);
  
  const result = stmt.run(book_id, member_id, due_date);
  return getLoanById(result.lastInsertRowid);
}

export function returnBook(loanId) {
  const db = getDatabase();
  const loan = getLoanById(loanId);
  if (!loan) return null;

  // Increment available copies
  bookService.incrementAvailable(loan.book_id);

  const stmt = db.prepare(`
    UPDATE loans
    SET return_date = CURRENT_TIMESTAMP, status = 'returned'
    WHERE id = ?
  `);
  
  stmt.run(loanId);
  return getLoanById(loanId);
}

export function checkOverdueLoans() {
  const db = getDatabase();
  return db.prepare(`
    SELECT * FROM loans
    WHERE status = 'active' AND due_date < CURRENT_TIMESTAMP
  `).all();
}
