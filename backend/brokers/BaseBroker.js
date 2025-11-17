// Base class for all broker integrations
export default class BaseBroker {
  constructor(credentials) {
    this.credentials = credentials;
    this.isConnected = false;
  }

  // Methods to be implemented by each broker
  async connect() {
    throw new Error('connect() must be implemented');
  }

  async disconnect() {
    throw new Error('disconnect() must be implemented');
  }

  async getAccountInfo() {
    throw new Error('getAccountInfo() must be implemented');
  }

  async getPositions() {
    throw new Error('getPositions() must be implemented');
  }

  async getOrders() {
    throw new Error('getOrders() must be implemented');
  }

  async placeOrder(orderParams) {
    throw new Error('placeOrder() must be implemented');
  }

  async cancelOrder(orderId) {
    throw new Error('cancelOrder() must be implemented');
  }

  async getQuote(symbol) {
    throw new Error('getQuote() must be implemented');
  }

  async getHistoricalData(symbol, interval, from, to) {
    throw new Error('getHistoricalData() must be implemented');
  }

  async subscribeToMarketData(symbols, callback) {
    throw new Error('subscribeToMarketData() must be implemented');
  }

  async unsubscribeFromMarketData(symbols) {
    throw new Error('unsubscribeFromMarketData() must be implemented');
  }

  // Helper methods
  validateOrderParams(params) {
    const required = ['symbol', 'quantity', 'orderType', 'side'];
    for (const field of required) {
      if (!params[field]) {
        throw new Error(`Missing required field: ${field}`);
      }
    }
  }

  formatResponse(success, data, error = null) {
    return {
      success,
      data: data || null,
      error: error || null,
      timestamp: new Date().toISOString()
    };
  }
}
