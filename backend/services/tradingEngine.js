import { activeBrokers } from '../routes/broker.js';
import db from '../config/database.js';

class TradingEngine {
  constructor() {
    this.activeStrategies = new Map();
    this.marketData = new Map();
  }

  // Start a strategy
  startStrategy(userId, strategyId, brokerName) {
    const strategy = db.getStrategyById(strategyId);
    if (!strategy) {
      throw new Error('Strategy not found');
    }

    const broker = activeBrokers.get(`${userId}-${brokerName}`);
    if (!broker) {
      throw new Error('Broker not connected');
    }

    const key = `${userId}-${strategyId}`;
    this.activeStrategies.set(key, {
      strategy,
      broker,
      userId,
      position: null,
      lastCheck: Date.now()
    });

    console.log(`Strategy ${strategyId} started for user ${userId}`);
  }

  // Stop a strategy
  stopStrategy(userId, strategyId) {
    const key = `${userId}-${strategyId}`;
    this.activeStrategies.delete(key);
    console.log(`Strategy ${strategyId} stopped for user ${userId}`);
  }

  // Main trading loop (called periodically)
  async processTick() {
    for (const [key, state] of this.activeStrategies.entries()) {
      try {
        await this.executeStrategy(state);
      } catch (error) {
        console.error(`Error processing strategy ${key}:`, error);
      }
    }
  }

  async executeStrategy(state) {
    const { strategy, broker, userId, position } = state;
    const { symbol, entryRules, exitRules, stopLoss, takeProfit } = strategy;

    // Get current quote
    const quoteResult = await broker.getQuote(symbol);
    if (!quoteResult.success) return;

    const currentPrice = quoteResult.data.lastPrice || quoteResult.data.bid;

    // Check if we should enter a position
    if (!position) {
      const shouldEnter = await this.checkEntryConditions(entryRules, symbol, broker);

      if (shouldEnter) {
        const orderResult = await broker.placeOrder({
          symbol,
          quantity: 1,
          orderType: 'MARKET',
          side: 'BUY'
        });

        if (orderResult.success) {
          state.position = {
            symbol,
            entry: currentPrice,
            quantity: 1,
            entryTime: new Date()
          };

          // Log trade
          db.createTrade({
            userId,
            strategyId: strategy.id,
            symbol,
            side: 'BUY',
            quantity: 1,
            price: currentPrice,
            type: 'ENTRY'
          });
        }
      }
    }
    // Check if we should exit position
    else {
      const pnlPercent = ((currentPrice - position.entry) / position.entry) * 100;

      let shouldExit = false;
      let exitReason = null;

      // Check stop loss
      if (stopLoss && pnlPercent <= -stopLoss) {
        shouldExit = true;
        exitReason = 'STOP_LOSS';
      }
      // Check take profit
      else if (takeProfit && pnlPercent >= takeProfit) {
        shouldExit = true;
        exitReason = 'TAKE_PROFIT';
      }
      // Check exit rules
      else if (await this.checkExitConditions(exitRules, symbol, broker)) {
        shouldExit = true;
        exitReason = 'SIGNAL';
      }

      if (shouldExit) {
        const orderResult = await broker.placeOrder({
          symbol,
          quantity: position.quantity,
          orderType: 'MARKET',
          side: 'SELL'
        });

        if (orderResult.success) {
          const pnl = (currentPrice - position.entry) * position.quantity;

          // Log trade
          db.createTrade({
            userId,
            strategyId: strategy.id,
            symbol,
            side: 'SELL',
            quantity: position.quantity,
            price: currentPrice,
            type: 'EXIT',
            pnl,
            reason: exitReason
          });

          state.position = null;
        }
      }
    }

    state.lastCheck = Date.now();
  }

  async checkEntryConditions(rules, symbol, broker) {
    // Implement your entry logic here
    // This is a simplified example
    return Math.random() < 0.01; // Random entry for demo
  }

  async checkExitConditions(rules, symbol, broker) {
    // Implement your exit logic here
    // This is a simplified example
    return Math.random() < 0.02; // Random exit for demo
  }
}

export default new TradingEngine();
