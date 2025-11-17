import express from 'express';
import { authenticate } from '../middleware/auth.js';
import db from '../config/database.js';
import { runBacktest } from '../services/backtestEngine.js';

const router = express.Router();

// Run backtest
router.post('/run', authenticate, async (req, res) => {
  try {
    const { strategyId, symbol, startDate, endDate, initialCapital, broker } = req.body;

    // Get strategy
    const strategy = db.getStrategyById(strategyId);
    if (!strategy) {
      return res.status(404).json({ error: 'Strategy not found' });
    }
    if (strategy.userId !== req.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    // Run backtest
    const result = await runBacktest({
      strategy,
      symbol,
      startDate,
      endDate,
      initialCapital: initialCapital || 100000,
      broker
    });

    // Save backtest results
    const backtest = db.createBacktest({
      userId: req.userId,
      strategyId,
      symbol,
      startDate,
      endDate,
      initialCapital,
      result
    });

    res.json(backtest);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get backtests for user
router.get('/', authenticate, (req, res) => {
  try {
    const backtests = db.getBacktestsByUserId(req.userId);
    res.json(backtests);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single backtest
router.get('/:id', authenticate, (req, res) => {
  try {
    const backtest = db.getBacktestById(req.params.id);
    if (!backtest) {
      return res.status(404).json({ error: 'Backtest not found' });
    }
    if (backtest.userId !== req.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }
    res.json(backtest);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
