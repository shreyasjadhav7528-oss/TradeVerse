import express from 'express';
import { authenticate } from '../middleware/auth.js';
import db from '../config/database.js';

const router = express.Router();

// Get all trades for user
router.get('/', authenticate, (req, res) => {
  try {
    const trades = db.getTradesByUserId(req.userId);
    res.json(trades);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get trades by strategy
router.get('/strategy/:strategyId', authenticate, (req, res) => {
  try {
    const trades = db.getTradesByStrategyId(req.params.strategyId);
    res.json(trades);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get trade statistics
router.get('/stats', authenticate, (req, res) => {
  try {
    const trades = db.getTradesByUserId(req.userId);

    const stats = {
      totalTrades: trades.length,
      profitableTrades: trades.filter(t => t.pnl > 0).length,
      losingTrades: trades.filter(t => t.pnl < 0).length,
      totalPnL: trades.reduce((sum, t) => sum + (t.pnl || 0), 0),
      winRate: trades.length > 0 ? (trades.filter(t => t.pnl > 0).length / trades.length * 100).toFixed(2) : 0
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
