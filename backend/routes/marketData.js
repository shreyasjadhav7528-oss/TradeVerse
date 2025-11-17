import express from 'express';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Search symbols
router.get('/search', authenticate, (req, res) => {
  try {
    const { query, market } = req.query;

    // Mock symbol search
    const allSymbols = {
      indian: [
        { symbol: 'RELIANCE', name: 'Reliance Industries', exchange: 'NSE' },
        { symbol: 'TCS', name: 'Tata Consultancy Services', exchange: 'NSE' },
        { symbol: 'INFY', name: 'Infosys', exchange: 'NSE' },
        { symbol: 'HDFCBANK', name: 'HDFC Bank', exchange: 'NSE' },
        { symbol: 'ICICIBANK', name: 'ICICI Bank', exchange: 'NSE' },
        { symbol: 'SBIN', name: 'State Bank of India', exchange: 'NSE' },
        { symbol: 'BHARTIARTL', name: 'Bharti Airtel', exchange: 'NSE' },
        { symbol: 'ITC', name: 'ITC Limited', exchange: 'NSE' }
      ],
      forex: [
        { symbol: 'EUR_USD', name: 'Euro / US Dollar', type: 'Forex' },
        { symbol: 'GBP_USD', name: 'British Pound / US Dollar', type: 'Forex' },
        { symbol: 'USD_JPY', name: 'US Dollar / Japanese Yen', type: 'Forex' },
        { symbol: 'USD_CHF', name: 'US Dollar / Swiss Franc', type: 'Forex' },
        { symbol: 'AUD_USD', name: 'Australian Dollar / US Dollar', type: 'Forex' },
        { symbol: 'USD_CAD', name: 'US Dollar / Canadian Dollar', type: 'Forex' }
      ]
    };

    let symbols = market === 'forex' ? allSymbols.forex : allSymbols.indian;

    if (query) {
      symbols = symbols.filter(s =>
        s.symbol.toLowerCase().includes(query.toLowerCase()) ||
        s.name.toLowerCase().includes(query.toLowerCase())
      );
    }

    res.json(symbols);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get market status
router.get('/status', authenticate, (req, res) => {
  try {
    const now = new Date();
    const hour = now.getHours();
    const day = now.getDay();

    // NSE trading hours: 9:15 AM - 3:30 PM IST (Monday-Friday)
    const nseOpen = day >= 1 && day <= 5 && hour >= 9 && hour < 16;

    // Forex market: 24/5
    const forexOpen = day >= 1 && day <= 5;

    res.json({
      NSE: {
        isOpen: nseOpen,
        nextOpen: nseOpen ? null : 'Next trading day at 9:15 AM IST',
        tradingHours: '9:15 AM - 3:30 PM IST'
      },
      BSE: {
        isOpen: nseOpen,
        nextOpen: nseOpen ? null : 'Next trading day at 9:15 AM IST',
        tradingHours: '9:15 AM - 3:30 PM IST'
      },
      Forex: {
        isOpen: forexOpen,
        nextOpen: forexOpen ? null : 'Monday',
        tradingHours: '24/5'
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
