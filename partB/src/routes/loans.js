// src/routes/loans.js
// Loan Management Routes

import express from 'express';
import * as loanService from '../services/loanService.js';

const router = express.Router();

// GET all loans
router.get('/', (req, res, next) => {
  try {
    const { status } = req.query;
    const loans = loanService.getAllLoans({ status });
    res.json({ data: loans, message: 'Loans retrieved', error: null });
  } catch (err) {
    next(err);
  }
});

// GET loan by ID
router.get('/:id', (req, res, next) => {
  try {
    const loan = loanService.getLoanById(parseInt(req.params.id));
    if (!loan) {
      return res.status(404).json({ error: 'Loan not found' });
    }
    res.json({ data: loan, message: 'Loan retrieved', error: null });
  } catch (err) {
    next(err);
  }
});

// POST create loan (borrow book)
router.post('/', (req, res, next) => {
  try {
    const { book_id, member_id, due_date } = req.body;
    
    if (!book_id || !member_id || !due_date) {
      return res.status(400).json({ 
        error: 'Missing required fields: book_id, member_id, due_date' 
      });
    }

    const newLoan = loanService.createLoan({
      book_id: parseInt(book_id),
      member_id: parseInt(member_id),
      due_date
    });

    res.status(201).json({ 
      data: newLoan, 
      message: 'Loan created', 
      error: null 
    });
  } catch (err) {
    next(err);
  }
});

// PUT return book (update loan status)
router.put('/:id/return', (req, res, next) => {
  try {
    const returned = loanService.returnBook(parseInt(req.params.id));
    if (!returned) {
      return res.status(404).json({ error: 'Loan not found' });
    }
    res.json({ data: returned, message: 'Book returned', error: null });
  } catch (err) {
    next(err);
  }
});

export default router;
