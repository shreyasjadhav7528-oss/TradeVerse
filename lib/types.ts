export interface Broker {
  id: string
  name: string
  logo: string
  type: 'indian' | 'forex'
  supported: boolean
}

export interface Strategy {
  id: string
  name: string
  description: string
  status: 'active' | 'paused' | 'stopped'
  pnl: number
  pnlPercentage: number
  trades: number
  winRate: number
  createdAt: string
}

export interface Position {
  id: string
  symbol: string
  type: 'long' | 'short'
  quantity: number
  entryPrice: number
  currentPrice: number
  pnl: number
  pnlPercentage: number
}

export interface Trade {
  id: string
  symbol: string
  type: 'buy' | 'sell'
  quantity: number
  price: number
  timestamp: string
  status: 'executed' | 'pending' | 'cancelled'
}

export interface MarketData {
  symbol: string
  price: number
  change: number
  changePercent: number
  volume: number
  high: number
  low: number
  open: number
}

export interface BacktestResult {
  totalReturn: number
  sharpeRatio: number
  maxDrawdown: number
  winRate: number
  totalTrades: number
  profitFactor: number
  avgWin: number
  avgLoss: number
}
