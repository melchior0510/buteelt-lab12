// src/routes/members.js
// Member Management Routes

import express from 'express';
import * as memberService from '../services/memberService.js';

const router = express.Router();

// GET all members
router.get('/', (req, res, next) => {
  try {
    const { search } = req.query;
    const members = memberService.getAllMembers({ search });
    res.json({ data: members, message: 'Members retrieved', error: null });
  } catch (err) {
    next(err);
  }
});

// GET member by ID
router.get('/:id', (req, res, next) => {
  try {
    const member = memberService.getMemberById(parseInt(req.params.id));
    if (!member) {
      return res.status(404).json({ error: 'Member not found' });
    }
    res.json({ data: member, message: 'Member retrieved', error: null });
  } catch (err) {
    next(err);
  }
});

// POST create new member
router.post('/', (req, res, next) => {
  try {
    const { name, email, phone } = req.body;
    
    if (!name || !email) {
      return res.status(400).json({ 
        error: 'Missing required fields: name, email' 
      });
    }

    const newMember = memberService.createMember({ name, email, phone });
    res.status(201).json({ 
      data: newMember, 
      message: 'Member created', 
      error: null 
    });
  } catch (err) {
    if (err.message.includes('UNIQUE constraint')) {
      return res.status(409).json({ error: 'Email already exists' });
    }
    next(err);
  }
});

// PUT update member
router.put('/:id', (req, res, next) => {
  try {
    const updated = memberService.updateMember(parseInt(req.params.id), req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Member not found' });
    }
    res.json({ data: updated, message: 'Member updated', error: null });
  } catch (err) {
    next(err);
  }
});

// DELETE member
router.delete('/:id', (req, res, next) => {
  try {
    const deleted = memberService.deleteMember(parseInt(req.params.id));
    if (!deleted) {
      return res.status(404).json({ error: 'Member not found' });
    }
    res.json({ data: null, message: 'Member deleted', error: null });
  } catch (err) {
    next(err);
  }
});

export default router;
