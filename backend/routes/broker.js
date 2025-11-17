import express from 'express';
import BrokerFactory from '../brokers/BrokerFactory.js';
import { authenticate } from '../middleware/auth.js';
import db from '../config/database.js';

const router = express.Router();

// Store active broker connections
const activeBrokers = new Map();

// Get supported brokers
router.get('/supported', (req, res) => {
  try {
    const brokers = BrokerFactory.getSupportedBrokers();
    res.json(brokers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Connect to a broker
router.post('/connect', authenticate, async (req, res) => {
  try {
    const { brokerName, credentials } = req.body;
    const userId = req.userId;

    // Create broker instance
    const broker = BrokerFactory.createBroker(brokerName, credentials);

    // Connect to broker
    const result = await broker.connect();

    if (result.success) {
      // Store connection
      const connectionKey = `${userId}-${brokerName}`;
      activeBrokers.set(connectionKey, broker);

      // Save to database
      db.createBrokerConnection({
        userId,
        brokerName,
        status: 'connected'
      });

      res.json({ message: 'Connected successfully', data: result.data });
    } else {
      res.status(400).json({ error: result.error });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Disconnect from broker
router.post('/disconnect', authenticate, async (req, res) => {
  try {
    const { brokerName } = req.body;
    const userId = req.userId;
    const connectionKey = `${userId}-${brokerName}`;

    const broker = activeBrokers.get(connectionKey);
    if (broker) {
      await broker.disconnect();
      activeBrokers.delete(connectionKey);
    }

    res.json({ message: 'Disconnected successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get account info
router.get('/account/:brokerName', authenticate, async (req, res) => {
  try {
    const { brokerName } = req.params;
    const userId = req.userId;
    const connectionKey = `${userId}-${brokerName}`;

    const broker = activeBrokers.get(connectionKey);
    if (!broker) {
      return res.status(400).json({ error: 'Not connected to broker' });
    }

    const result = await broker.getAccountInfo();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get positions
router.get('/positions/:brokerName', authenticate, async (req, res) => {
  try {
    const { brokerName } = req.params;
    const userId = req.userId;
    const connectionKey = `${userId}-${brokerName}`;

    const broker = activeBrokers.get(connectionKey);
    if (!broker) {
      return res.status(400).json({ error: 'Not connected to broker' });
    }

    const result = await broker.getPositions();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get orders
router.get('/orders/:brokerName', authenticate, async (req, res) => {
  try {
    const { brokerName } = req.params;
    const userId = req.userId;
    const connectionKey = `${userId}-${brokerName}`;

    const broker = activeBrokers.get(connectionKey);
    if (!broker) {
      return res.status(400).json({ error: 'Not connected to broker' });
    }

    const result = await broker.getOrders();
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Place order
router.post('/order/:brokerName', authenticate, async (req, res) => {
  try {
    const { brokerName } = req.params;
    const userId = req.userId;
    const connectionKey = `${userId}-${brokerName}`;

    const broker = activeBrokers.get(connectionKey);
    if (!broker) {
      return res.status(400).json({ error: 'Not connected to broker' });
    }

    const result = await broker.placeOrder(req.body);

    // Log trade
    if (result.success) {
      db.createTrade({
        userId,
        brokerName,
        ...req.body,
        orderId: result.data.orderId
      });
    }

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Cancel order
router.delete('/order/:brokerName/:orderId', authenticate, async (req, res) => {
  try {
    const { brokerName, orderId } = req.params;
    const userId = req.userId;
    const connectionKey = `${userId}-${brokerName}`;

    const broker = activeBrokers.get(connectionKey);
    if (!broker) {
      return res.status(400).json({ error: 'Not connected to broker' });
    }

    const result = await broker.cancelOrder(orderId);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get quote
router.get('/quote/:brokerName/:symbol', authenticate, async (req, res) => {
  try {
    const { brokerName, symbol } = req.params;
    const userId = req.userId;
    const connectionKey = `${userId}-${brokerName}`;

    const broker = activeBrokers.get(connectionKey);
    if (!broker) {
      return res.status(400).json({ error: 'Not connected to broker' });
    }

    const result = await broker.getQuote(symbol);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get historical data
router.get('/historical/:brokerName/:symbol', authenticate, async (req, res) => {
  try {
    const { brokerName, symbol } = req.params;
    const { interval, from, to } = req.query;
    const userId = req.userId;
    const connectionKey = `${userId}-${brokerName}`;

    const broker = activeBrokers.get(connectionKey);
    if (!broker) {
      return res.status(400).json({ error: 'Not connected to broker' });
    }

    const result = await broker.getHistoricalData(symbol, interval, from, to);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get active connections
router.get('/connections', authenticate, (req, res) => {
  try {
    const userId = req.userId;
    const connections = db.getBrokerConnectionsByUserId(userId);
    res.json(connections);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export { activeBrokers };
export default router;
