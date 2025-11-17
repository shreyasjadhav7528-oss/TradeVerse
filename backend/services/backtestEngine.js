import { activeBrokers } from '../routes/broker.js';
import BrokerFactory from '../brokers/BrokerFactory.js';

export async function runBacktest(config) {
  const { strategy, symbol, startDate, endDate, initialCapital, broker } = config;

  try {
    // Create temporary broker connection for historical data
    const brokerInstance = BrokerFactory.createBroker(broker, {});

    // Get historical data
    const historicalData = await brokerInstance.getHistoricalData(symbol, '1day', startDate, endDate);

    if (!historicalData.success) {
      throw new Error('Failed to fetch historical data');
    }

    const candles = historicalData.data.data || historicalData.data.candles || [];

    // Initialize backtest state
    let capital = initialCapital;
    let position = null;
    let trades = [];
    let equity = [initialCapital];

    // Parse strategy rules
    const { entryRules, exitRules, stopLoss, takeProfit, positionSize } = strategy;

    // Simulate trades
    for (let i = 1; i < candles.length; i++) {
      const currentCandle = candles[i];
      const previousCandle = candles[i - 1];

      const price = currentCandle.close || currentCandle.mid?.c || 0;

      // Check entry conditions
      if (!position && shouldEnter(entryRules, candles, i)) {
        const quantity = calculatePositionSize(positionSize, capital, price);
        position = {
          symbol,
          entry: price,
          quantity,
          entryTime: currentCandle.timestamp || currentCandle.time,
          type: 'LONG'
        };

        trades.push({
          type: 'ENTRY',
          price,
          quantity,
          time: position.entryTime,
          capital
        });
      }

      // Check exit conditions
      if (position) {
        const pnl = (price - position.entry) * position.quantity;
        const pnlPercent = ((price - position.entry) / position.entry) * 100;

        let exitReason = null;

        // Check stop loss
        if (stopLoss && pnlPercent <= -stopLoss) {
          exitReason = 'STOP_LOSS';
        }
        // Check take profit
        else if (takeProfit && pnlPercent >= takeProfit) {
          exitReason = 'TAKE_PROFIT';
        }
        // Check exit rules
        else if (shouldExit(exitRules, candles, i)) {
          exitReason = 'SIGNAL';
        }

        if (exitReason) {
          capital += pnl;
          trades.push({
            type: 'EXIT',
            price,
            quantity: position.quantity,
            time: currentCandle.timestamp || currentCandle.time,
            pnl,
            pnlPercent,
            reason: exitReason,
            capital
          });
          position = null;
        }
      }

      equity.push(capital + (position ? (price - position.entry) * position.quantity : 0));
    }

    // Calculate statistics
    const completedTrades = trades.filter(t => t.type === 'EXIT');
    const winningTrades = completedTrades.filter(t => t.pnl > 0);
    const losingTrades = completedTrades.filter(t => t.pnl < 0);

    const totalReturn = ((capital - initialCapital) / initialCapital) * 100;
    const winRate = completedTrades.length > 0 ? (winningTrades.length / completedTrades.length) * 100 : 0;
    const averageWin = winningTrades.length > 0 ? winningTrades.reduce((sum, t) => sum + t.pnl, 0) / winningTrades.length : 0;
    const averageLoss = losingTrades.length > 0 ? losingTrades.reduce((sum, t) => sum + t.pnl, 0) / losingTrades.length : 0;
    const profitFactor = Math.abs(averageLoss) > 0 ? Math.abs(averageWin * winningTrades.length / (averageLoss * losingTrades.length)) : 0;

    // Calculate max drawdown
    let maxDrawdown = 0;
    let peak = equity[0];
    for (let val of equity) {
      if (val > peak) peak = val;
      const drawdown = ((peak - val) / peak) * 100;
      if (drawdown > maxDrawdown) maxDrawdown = drawdown;
    }

    return {
      summary: {
        initialCapital,
        finalCapital: capital,
        totalReturn: totalReturn.toFixed(2),
        totalTrades: completedTrades.length,
        winningTrades: winningTrades.length,
        losingTrades: losingTrades.length,
        winRate: winRate.toFixed(2),
        averageWin: averageWin.toFixed(2),
        averageLoss: averageLoss.toFixed(2),
        profitFactor: profitFactor.toFixed(2),
        maxDrawdown: maxDrawdown.toFixed(2)
      },
      trades,
      equity
    };

  } catch (error) {
    throw new Error(`Backtest failed: ${error.message}`);
  }
}

function shouldEnter(entryRules, candles, index) {
  // Simple moving average crossover example
  if (entryRules.type === 'SMA_CROSSOVER') {
    const shortPeriod = entryRules.shortPeriod || 10;
    const longPeriod = entryRules.longPeriod || 20;

    if (index < longPeriod) return false;

    const shortSMA = calculateSMA(candles, index, shortPeriod);
    const longSMA = calculateSMA(candles, index, longPeriod);
    const prevShortSMA = calculateSMA(candles, index - 1, shortPeriod);
    const prevLongSMA = calculateSMA(candles, index - 1, longPeriod);

    return prevShortSMA <= prevLongSMA && shortSMA > longSMA;
  }

  // RSI strategy
  if (entryRules.type === 'RSI') {
    const period = entryRules.period || 14;
    const threshold = entryRules.threshold || 30;

    if (index < period) return false;

    const rsi = calculateRSI(candles, index, period);
    return rsi < threshold;
  }

  return false;
}

function shouldExit(exitRules, candles, index) {
  // Simple moving average crossover example
  if (exitRules.type === 'SMA_CROSSOVER') {
    const shortPeriod = exitRules.shortPeriod || 10;
    const longPeriod = exitRules.longPeriod || 20;

    if (index < longPeriod) return false;

    const shortSMA = calculateSMA(candles, index, shortPeriod);
    const longSMA = calculateSMA(candles, index, longPeriod);
    const prevShortSMA = calculateSMA(candles, index - 1, shortPeriod);
    const prevLongSMA = calculateSMA(candles, index - 1, longPeriod);

    return prevShortSMA >= prevLongSMA && shortSMA < longSMA;
  }

  // RSI strategy
  if (exitRules.type === 'RSI') {
    const period = exitRules.period || 14;
    const threshold = exitRules.threshold || 70;

    if (index < period) return false;

    const rsi = calculateRSI(candles, index, period);
    return rsi > threshold;
  }

  return false;
}

function calculatePositionSize(sizeType, capital, price) {
  if (sizeType === 'FIXED') {
    return 1;
  } else if (sizeType === 'PERCENT') {
    return Math.floor((capital * 0.1) / price);
  }
  return 1;
}

function calculateSMA(candles, index, period) {
  let sum = 0;
  for (let i = index - period + 1; i <= index; i++) {
    sum += candles[i].close || candles[i].mid?.c || 0;
  }
  return sum / period;
}

function calculateRSI(candles, index, period) {
  let gains = 0;
  let losses = 0;

  for (let i = index - period + 1; i <= index; i++) {
    const change = (candles[i].close || candles[i].mid?.c || 0) - (candles[i - 1].close || candles[i - 1].mid?.c || 0);
    if (change > 0) gains += change;
    else losses -= change;
  }

  const avgGain = gains / period;
  const avgLoss = losses / period;
  const rs = avgLoss === 0 ? 100 : avgGain / avgLoss;
  return 100 - (100 / (1 + rs));
}
