// Simple in-memory database for demo
// In production, use MongoDB, PostgreSQL, etc.

class Database {
  constructor() {
    this.users = [];
    this.strategies = [];
    this.trades = [];
    this.brokerConnections = [];
    this.backtests = [];
  }

  // User operations
  createUser(user) {
    const newUser = { ...user, id: this.generateId() };
    this.users.push(newUser);
    return newUser;
  }

  findUserByEmail(email) {
    return this.users.find(user => user.email === email);
  }

  findUserById(id) {
    return this.users.find(user => user.id === id);
  }

  // Strategy operations
  createStrategy(strategy) {
    const newStrategy = { ...strategy, id: this.generateId(), createdAt: new Date() };
    this.strategies.push(newStrategy);
    return newStrategy;
  }

  getStrategiesByUserId(userId) {
    return this.strategies.filter(s => s.userId === userId);
  }

  getStrategyById(id) {
    return this.strategies.find(s => s.id === id);
  }

  updateStrategy(id, updates) {
    const index = this.strategies.findIndex(s => s.id === id);
    if (index !== -1) {
      this.strategies[index] = { ...this.strategies[index], ...updates };
      return this.strategies[index];
    }
    return null;
  }

  deleteStrategy(id) {
    const index = this.strategies.findIndex(s => s.id === id);
    if (index !== -1) {
      this.strategies.splice(index, 1);
      return true;
    }
    return false;
  }

  // Trade operations
  createTrade(trade) {
    const newTrade = { ...trade, id: this.generateId(), timestamp: new Date() };
    this.trades.push(newTrade);
    return newTrade;
  }

  getTradesByUserId(userId) {
    return this.trades.filter(t => t.userId === userId);
  }

  getTradesByStrategyId(strategyId) {
    return this.trades.filter(t => t.strategyId === strategyId);
  }

  // Broker connection operations
  createBrokerConnection(connection) {
    const newConnection = { ...connection, id: this.generateId(), connectedAt: new Date() };
    this.brokerConnections.push(newConnection);
    return newConnection;
  }

  getBrokerConnectionsByUserId(userId) {
    return this.brokerConnections.filter(b => b.userId === userId);
  }

  deleteBrokerConnection(id) {
    const index = this.brokerConnections.findIndex(b => b.id === id);
    if (index !== -1) {
      this.brokerConnections.splice(index, 1);
      return true;
    }
    return false;
  }

  // Backtest operations
  createBacktest(backtest) {
    const newBacktest = { ...backtest, id: this.generateId(), createdAt: new Date() };
    this.backtests.push(newBacktest);
    return newBacktest;
  }

  getBacktestsByUserId(userId) {
    return this.backtests.filter(b => b.userId === userId);
  }

  getBacktestById(id) {
    return this.backtests.find(b => b.id === id);
  }

  // Utility
  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}

export default new Database();
