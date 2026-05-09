// src/routes/books.js
// Book Management Routes

import express from 'express';
import * as bookService from '../services/bookService.js';

const router = express.Router();

// GET all books with optional search/filter
router.get('/', (req, res, next) => {
  try {
    const { search, category } = req.query;
    const books = bookService.getAllBooks({ search, category });
    res.json({ data: books, message: 'Books retrieved', error: null });
  } catch (err) {
    next(err);
  }
});

// GET book by ID
router.get('/:id', (req, res, next) => {
  try {
    const book = bookService.getBookById(parseInt(req.params.id));
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.json({ data: book, message: 'Book retrieved', error: null });
  } catch (err) {
    next(err);
  }
});

// POST create new book
router.post('/', (req, res, next) => {
  try {
    const { isbn, title, author, category, total_copies } = req.body;
    
    // Validation
    if (!isbn || !title || !author) {
      return res.status(400).json({ 
        error: 'Missing required fields: isbn, title, author' 
      });
    }

    const newBook = bookService.createBook({
      isbn,
      title,
      author,
      category,
      total_copies: total_copies || 1
    });

    res.status(201).json({ 
      data: newBook, 
      message: 'Book created', 
      error: null 
    });
  } catch (err) {
    if (err.message.includes('UNIQUE constraint')) {
      return res.status(409).json({ error: 'ISBN already exists' });
    }
    next(err);
  }
});

// PUT update book
router.put('/:id', (req, res, next) => {
  try {
    const updated = bookService.updateBook(parseInt(req.params.id), req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.json({ data: updated, message: 'Book updated', error: null });
  } catch (err) {
    next(err);
  }
});

// DELETE book
router.delete('/:id', (req, res, next) => {
  try {
    const deleted = bookService.deleteBook(parseInt(req.params.id));
    if (!deleted) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.json({ data: null, message: 'Book deleted', error: null });
  } catch (err) {
    next(err);
  }
});

export default router;
