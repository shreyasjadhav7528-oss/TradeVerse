import express from 'express';
import { authenticate } from '../middleware/auth.js';
import db from '../config/database.js';

const router = express.Router();

// Get all strategies for user
router.get('/', authenticate, (req, res) => {
  try {
    const strategies = db.getStrategiesByUserId(req.userId);
    res.json(strategies);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single strategy
router.get('/:id', authenticate, (req, res) => {
  try {
    const strategy = db.getStrategyById(req.params.id);
    if (!strategy) {
      return res.status(404).json({ error: 'Strategy not found' });
    }
    if (strategy.userId !== req.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }
    res.json(strategy);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create strategy
router.post('/', authenticate, (req, res) => {
  try {
    const strategy = db.createStrategy({
      ...req.body,
      userId: req.userId,
      status: 'inactive'
    });
    res.status(201).json(strategy);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update strategy
router.put('/:id', authenticate, (req, res) => {
  try {
    const strategy = db.getStrategyById(req.params.id);
    if (!strategy) {
      return res.status(404).json({ error: 'Strategy not found' });
    }
    if (strategy.userId !== req.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const updated = db.updateStrategy(req.params.id, req.body);
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete strategy
router.delete('/:id', authenticate, (req, res) => {
  try {
    const strategy = db.getStrategyById(req.params.id);
    if (!strategy) {
      return res.status(404).json({ error: 'Strategy not found' });
    }
    if (strategy.userId !== req.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    db.deleteStrategy(req.params.id);
    res.json({ message: 'Strategy deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Activate/Deactivate strategy
router.post('/:id/toggle', authenticate, (req, res) => {
  try {
    const strategy = db.getStrategyById(req.params.id);
    if (!strategy) {
      return res.status(404).json({ error: 'Strategy not found' });
    }
    if (strategy.userId !== req.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const newStatus = strategy.status === 'active' ? 'inactive' : 'active';
    const updated = db.updateStrategy(req.params.id, { status: newStatus });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
