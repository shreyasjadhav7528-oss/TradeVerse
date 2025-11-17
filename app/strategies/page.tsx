"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { formatCurrency, formatPercentage } from "@/lib/utils"
import Link from "next/link"

export default function Strategies() {
  const strategies = [
    {
      id: "1",
      name: "Momentum Breakout",
      description: "Trades breakouts above resistance with volume confirmation",
      status: "active",
      pnl: 125000,
      pnlPercent: 12.5,
      trades: 45,
      winRate: 68,
      avgWin: 5200,
      avgLoss: -2100,
      maxDrawdown: 8.5,
      sharpeRatio: 1.85,
      markets: ["NSE", "BSE"],
    },
    {
      id: "2",
      name: "Mean Reversion",
      description: "Buys oversold conditions and sells overbought levels",
      status: "active",
      pnl: 85000,
      pnlPercent: 8.5,
      trades: 32,
      winRate: 72,
      avgWin: 4800,
      avgLoss: -1800,
      maxDrawdown: 5.2,
      sharpeRatio: 2.15,
      markets: ["NSE"],
    },
    {
      id: "3",
      name: "Trend Following",
      description: "Follows strong trends using moving average crossovers",
      status: "paused",
      pnl: -15000,
      pnlPercent: -1.5,
      trades: 18,
      winRate: 45,
      avgWin: 6500,
      avgLoss: -3200,
      maxDrawdown: 12.8,
      sharpeRatio: 0.65,
      markets: ["NSE", "BSE"],
    },
    {
      id: "4",
      name: "Forex Scalper",
      description: "High-frequency scalping on major currency pairs",
      status: "active",
      pnl: 42000,
      pnlPercent: 4.2,
      trades: 156,
      winRate: 58,
      avgWin: 850,
      avgLoss: -420,
      maxDrawdown: 6.5,
      sharpeRatio: 1.45,
      markets: ["Forex"],
    },
    {
      id: "5",
      name: "Options Straddle",
      description: "Volatility-based options straddle strategy",
      status: "stopped",
      pnl: 28000,
      pnlPercent: 2.8,
      trades: 12,
      winRate: 75,
      avgWin: 5200,
      avgLoss: -2800,
      maxDrawdown: 4.2,
      sharpeRatio: 1.92,
      markets: ["NSE"],
    },
  ]

  const indicators = [
    "Moving Averages",
    "RSI",
    "MACD",
    "Bollinger Bands",
    "Volume Profile",
    "Fibonacci Retracement",
    "Stochastic",
    "ATR",
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Trading Strategies</h1>
            <p className="text-gray-400">Manage and monitor your algorithmic trading strategies</p>
          </div>
          <Link href="/strategies/builder">
            <Button size="lg">
              Create New Strategy
            </Button>
          </Link>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Total Strategies</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{strategies.length}</div>
              <p className="text-xs text-gray-400 mt-1">
                {strategies.filter(s => s.status === 'active').length} Active
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Total P&L</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-500">
                {formatCurrency(strategies.reduce((sum, s) => sum + s.pnl, 0))}
              </div>
              <p className="text-xs text-green-500 mt-1">
                {formatPercentage(strategies.reduce((sum, s) => sum + s.pnlPercent, 0) / strategies.length)}
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Total Trades</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">
                {strategies.reduce((sum, s) => sum + s.trades, 0)}
              </div>
              <p className="text-xs text-gray-400 mt-1">All Strategies</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Avg Win Rate</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">
                {(strategies.reduce((sum, s) => sum + s.winRate, 0) / strategies.length).toFixed(1)}%
              </div>
              <p className="text-xs text-gray-400 mt-1">Across All</p>
            </CardContent>
          </Card>
        </div>

        {/* Strategies List */}
        <div className="grid grid-cols-1 gap-6 mb-8">
          {strategies.map((strategy) => (
            <Card key={strategy.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <CardTitle>{strategy.name}</CardTitle>
                      <Badge variant={
                        strategy.status === 'active' ? 'success' :
                        strategy.status === 'paused' ? 'warning' : 'outline'
                      }>
                        {strategy.status}
                      </Badge>
                      {strategy.markets.map(market => (
                        <Badge key={market} variant="outline" className="text-xs">
                          {market}
                        </Badge>
                      ))}
                    </div>
                    <CardDescription>{strategy.description}</CardDescription>
                  </div>
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${strategy.pnl >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                      {formatCurrency(strategy.pnl)}
                    </div>
                    <div className={`text-sm ${strategy.pnlPercent >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                      {formatPercentage(strategy.pnlPercent)}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-4">
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Trades</div>
                    <div className="text-lg font-semibold text-white">{strategy.trades}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Win Rate</div>
                    <div className="text-lg font-semibold text-white">{strategy.winRate}%</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Avg Win</div>
                    <div className="text-lg font-semibold text-green-500">{formatCurrency(strategy.avgWin)}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Avg Loss</div>
                    <div className="text-lg font-semibold text-red-500">{formatCurrency(strategy.avgLoss)}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Max DD</div>
                    <div className="text-lg font-semibold text-white">{strategy.maxDrawdown}%</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 mb-1">Sharpe</div>
                    <div className="text-lg font-semibold text-white">{strategy.sharpeRatio}</div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    View Details
                  </Button>
                  <Button size="sm" variant="outline">
                    Edit Strategy
                  </Button>
                  {strategy.status === 'active' ? (
                    <Button size="sm" variant="outline">
                      Pause
                    </Button>
                  ) : (
                    <Button size="sm">
                      Activate
                    </Button>
                  )}
                  <Button size="sm" variant="destructive">
                    Stop
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Available Indicators */}
        <Card>
          <CardHeader>
            <CardTitle>Available Technical Indicators</CardTitle>
            <CardDescription>Use these indicators to build your custom strategies</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {indicators.map((indicator) => (
                <Badge key={indicator} variant="outline" className="text-sm py-2 px-4">
                  {indicator}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
