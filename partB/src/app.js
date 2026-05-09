// src/app.js
// Mini Library Express Application

import express from 'express';
import cors from 'cors';
import { initDatabase } from './database.js';

const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.static('public'));

// Initialize database
initDatabase();

// Routes (to be implemented)
// import bookRoutes from './routes/books.js';
// import memberRoutes from './routes/members.js';
// import loanRoutes from './routes/loans.js';

// app.use('/api/books', bookRoutes);
// app.use('/api/members', memberRoutes);
// app.use('/api/loans', loanRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Mini Library API running on http://localhost:${PORT}`);
});

export default app;
