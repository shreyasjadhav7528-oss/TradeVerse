"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { formatCurrency, formatPercentage } from "@/lib/utils"
import { useState } from "react"

export default function Dashboard() {
  const [portfolioValue] = useState(2450000)
  const [todayPnL] = useState(45600)
  const [todayPnLPercent] = useState(1.89)
  
  const positions = [
    { symbol: "RELIANCE", type: "long", qty: 100, entry: 2450, current: 2485, pnl: 3500, pnlPercent: 1.43 },
    { symbol: "TCS", type: "long", qty: 50, entry: 3680, current: 3720, pnl: 2000, pnlPercent: 1.09 },
    { symbol: "INFY", type: "short", qty: 75, entry: 1540, current: 1525, pnl: 1125, pnlPercent: 0.97 },
    { symbol: "EURUSD", type: "long", qty: 10000, entry: 1.0850, current: 1.0875, pnl: 250, pnlPercent: 0.23 },
  ]
  
  const strategies = [
    { name: "Momentum Breakout", status: "active", pnl: 125000, pnlPercent: 12.5, trades: 45, winRate: 68 },
    { name: "Mean Reversion", status: "active", pnl: 85000, pnlPercent: 8.5, trades: 32, winRate: 72 },
    { name: "Trend Following", status: "paused", pnl: -15000, pnlPercent: -1.5, trades: 18, winRate: 45 },
  ]
  
  const recentTrades = [
    { symbol: "HDFC", type: "buy", qty: 50, price: 1650, time: "10:45 AM", status: "executed" },
    { symbol: "ICICIBANK", type: "sell", qty: 100, price: 985, time: "10:30 AM", status: "executed" },
    { symbol: "GBPUSD", type: "buy", qty: 5000, price: 1.2650, time: "10:15 AM", status: "executed" },
    { symbol: "SBIN", type: "buy", qty: 200, price: 625, time: "10:00 AM", status: "executed" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-gray-400">Monitor your portfolio and active strategies</p>
        </div>

        {/* Portfolio Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Portfolio Value</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{formatCurrency(portfolioValue)}</div>
              <p className="text-xs text-gray-400 mt-1">Total Assets</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Today's P&L</CardDescription>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${todayPnL >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                {formatCurrency(todayPnL)}
              </div>
              <p className={`text-xs mt-1 ${todayPnLPercent >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                {formatPercentage(todayPnLPercent)}
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Active Positions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{positions.length}</div>
              <p className="text-xs text-gray-400 mt-1">Open Trades</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Active Strategies</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">
                {strategies.filter(s => s.status === 'active').length}
              </div>
              <p className="text-xs text-gray-400 mt-1">Running Now</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Active Positions */}
          <Card>
            <CardHeader>
              <CardTitle>Active Positions</CardTitle>
              <CardDescription>Current open positions across all brokers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {positions.map((position) => (
                  <div key={position.symbol} className="flex items-center justify-between p-4 rounded-lg bg-gray-800/50">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-white">{position.symbol}</span>
                        <Badge variant={position.type === 'long' ? 'success' : 'danger'} className="text-xs">
                          {position.type.toUpperCase()}
                        </Badge>
                      </div>
                      <div className="text-sm text-gray-400">
                        Qty: {position.qty} | Entry: {formatCurrency(position.entry, position.symbol.includes('USD') ? 'USD' : 'INR')}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`font-semibold ${position.pnl >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                        {formatCurrency(position.pnl, position.symbol.includes('USD') ? 'USD' : 'INR')}
                      </div>
                      <div className={`text-sm ${position.pnlPercent >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                        {formatPercentage(position.pnlPercent)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Active Strategies */}
          <Card>
            <CardHeader>
              <CardTitle>Active Strategies</CardTitle>
              <CardDescription>Performance of your trading strategies</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {strategies.map((strategy) => (
                  <div key={strategy.name} className="p-4 rounded-lg bg-gray-800/50">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-white">{strategy.name}</span>
                        <Badge variant={strategy.status === 'active' ? 'success' : 'warning'}>
                          {strategy.status}
                        </Badge>
                      </div>
                      <div className={`font-semibold ${strategy.pnl >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                        {formatCurrency(strategy.pnl)}
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-400">
                      <span>Trades: {strategy.trades}</span>
                      <span>Win Rate: {strategy.winRate}%</span>
                      <span className={strategy.pnlPercent >= 0 ? 'text-green-500' : 'text-red-500'}>
                        {formatPercentage(strategy.pnlPercent)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-4" variant="outline">
                View All Strategies
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Trades */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Trades</CardTitle>
            <CardDescription>Latest executed trades across all strategies</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-800">
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Symbol</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Type</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-gray-400">Quantity</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-gray-400">Price</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Time</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentTrades.map((trade, idx) => (
                    <tr key={idx} className="border-b border-gray-800/50">
                      <td className="py-3 px-4 text-white font-medium">{trade.symbol}</td>
                      <td className="py-3 px-4">
                        <Badge variant={trade.type === 'buy' ? 'success' : 'danger'}>
                          {trade.type.toUpperCase()}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-right text-gray-300">{trade.qty}</td>
                      <td className="py-3 px-4 text-right text-gray-300">
                        {formatCurrency(trade.price, trade.symbol.includes('USD') ? 'USD' : 'INR')}
                      </td>
                      <td className="py-3 px-4 text-gray-400">{trade.time}</td>
                      <td className="py-3 px-4">
                        <Badge variant="success">{trade.status}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
