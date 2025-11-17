import ZerodhaBroker from './ZerodhaBroker.js';
import OandaBroker from './OandaBroker.js';

// Factory to create broker instances
export default class BrokerFactory {
  static createBroker(brokerName, credentials) {
    switch (brokerName.toLowerCase()) {
      case 'zerodha':
        return new ZerodhaBroker(credentials);

      case 'oanda':
        return new OandaBroker(credentials);

      case 'angelone':
      case 'angel':
        // Implement AngelOne broker
        throw new Error('AngelOne broker not yet implemented. Use Zerodha for Indian stocks demo.');

      case 'upstox':
        // Implement Upstox broker
        throw new Error('Upstox broker not yet implemented. Use Zerodha for Indian stocks demo.');

      case 'fyers':
        // Implement FYERS broker
        throw new Error('FYERS broker not yet implemented. Use Zerodha for Indian stocks demo.');

      case 'interactivebrokers':
      case 'ib':
        // Implement Interactive Brokers
        throw new Error('Interactive Brokers not yet implemented. Use OANDA for Forex demo.');

      case 'metatrader':
      case 'mt5':
        // Implement MetaTrader 5
        throw new Error('MetaTrader not yet implemented. Use OANDA for Forex demo.');

      default:
        throw new Error(`Broker ${brokerName} is not supported`);
    }
  }

  static getSupportedBrokers() {
    return {
      indian: [
        { name: 'Zerodha', id: 'zerodha', markets: ['NSE', 'BSE', 'NFO', 'MCX'], status: 'active' },
        { name: 'Angel One', id: 'angelone', markets: ['NSE', 'BSE', 'NFO', 'MCX'], status: 'planned' },
        { name: 'Upstox', id: 'upstox', markets: ['NSE', 'BSE', 'NFO', 'MCX'], status: 'planned' },
        { name: 'FYERS', id: 'fyers', markets: ['NSE', 'BSE', 'NFO', 'MCX'], status: 'planned' }
      ],
      forex: [
        { name: 'OANDA', id: 'oanda', markets: ['Forex', 'CFDs', 'Commodities'], status: 'active' },
        { name: 'Interactive Brokers', id: 'ib', markets: ['Forex', 'Stocks', 'Options', 'Futures'], status: 'planned' },
        { name: 'MetaTrader 5', id: 'mt5', markets: ['Forex', 'CFDs', 'Commodities'], status: 'planned' }
      ]
    };
  }
}
