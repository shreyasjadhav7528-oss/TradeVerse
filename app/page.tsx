import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function Home() {
  const features = [
    {
      title: "Multi-Broker Support",
      description: "Connect with Zerodha, Angel One, Upstox, FXCM, OANDA, and more. Trade across Indian and Forex markets seamlessly.",
    },
    {
      title: "Strategy Builder",
      description: "Create custom trading strategies with our intuitive visual builder. No coding required.",
    },
    {
      title: "Advanced Backtesting",
      description: "Test your strategies against historical data with detailed performance metrics and analytics.",
    },
    {
      title: "Real-Time Execution",
      description: "Execute trades in real-time with low latency and high reliability across all supported brokers.",
    },
    {
      title: "Risk Management",
      description: "Built-in risk management tools including stop-loss, take-profit, and position sizing.",
    },
    {
      title: "Analytics Dashboard",
      description: "Comprehensive analytics with P&L tracking, win rates, drawdowns, and performance metrics.",
    },
  ]

  const brokers = [
    { name: "Zerodha", type: "Indian" },
    { name: "Angel One", type: "Indian" },
    { name: "Upstox", type: "Indian" },
    { name: "FXCM", type: "Forex" },
    { name: "OANDA", type: "Forex" },
    { name: "IC Markets", type: "Forex" },
  ]

  const pricingPlans = [
    {
      name: "Starter",
      price: "₹999",
      period: "/month",
      features: [
        "1 Broker Connection",
        "5 Active Strategies",
        "Basic Backtesting",
        "Email Support",
        "Real-time Data",
      ],
    },
    {
      name: "Professional",
      price: "₹2,999",
      period: "/month",
      features: [
        "3 Broker Connections",
        "Unlimited Strategies",
        "Advanced Backtesting",
        "Priority Support",
        "Real-time Data",
        "Advanced Analytics",
        "API Access",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      price: "₹9,999",
      period: "/month",
      features: [
        "Unlimited Brokers",
        "Unlimited Strategies",
        "Premium Backtesting",
        "24/7 Dedicated Support",
        "Real-time Data",
        "Advanced Analytics",
        "Full API Access",
        "Custom Integrations",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950">
      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-20 pb-32">
        <div className="text-center max-w-4xl mx-auto">
          <Badge className="mb-4">
            Now Supporting Indian & Forex Markets
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Algorithmic Trading
            <span className="block bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
              Made Simple
            </span>
          </h1>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Build, backtest, and deploy trading strategies across multiple brokers. 
            Trade Indian stocks, commodities, and Forex markets with confidence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard">
              <Button size="lg" className="w-full sm:w-auto">
                Start Trading Now
              </Button>
            </Link>
            <Link href="/backtesting">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Try Backtesting
              </Button>
            </Link>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
            <div>
              <div className="text-3xl font-bold text-white">10K+</div>
              <div className="text-gray-400 text-sm">Active Traders</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">₹500Cr+</div>
              <div className="text-gray-400 text-sm">Volume Traded</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">6+</div>
              <div className="text-gray-400 text-sm">Broker Integrations</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">99.9%</div>
              <div className="text-gray-400 text-sm">Uptime</div>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Brokers */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Supported Brokers
          </h2>
          <p className="text-gray-400 text-lg">
            Connect with leading brokers across Indian and Forex markets
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-5xl mx-auto">
          {brokers.map((broker) => (
            <Card key={broker.name} className="text-center">
              <CardContent className="p-6">
                <div className="h-12 flex items-center justify-center mb-2">
                  <span className="text-2xl font-bold text-white">{broker.name[0]}</span>
                </div>
                <div className="text-sm font-medium text-white">{broker.name}</div>
                <Badge variant="outline" className="mt-2 text-xs">
                  {broker.type}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Powerful Features
          </h2>
          <p className="text-gray-400 text-lg">
            Everything you need to succeed in algorithmic trading
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-gray-400 text-lg">
            Choose the plan that fits your trading needs
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan) => (
            <Card key={plan.name} className={plan.popular ? "border-blue-500 border-2" : ""}>
              <CardHeader>
                {plan.popular && (
                  <Badge variant="success" className="w-fit mb-2">
                    Most Popular
                  </Badge>
                )}
                <CardTitle>{plan.name}</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-gray-400">{plan.period}</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center text-gray-300 text-sm">
                      <svg
                        className="w-5 h-5 mr-2 text-green-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button className="w-full mt-6" variant={plan.popular ? "default" : "outline"}>
                  Get Started
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-20">
        <Card className="bg-gradient-to-r from-blue-600 to-purple-600 border-0">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Start Trading?
            </h2>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of traders who trust TradeVerse for their algorithmic trading needs.
            </p>
            <Link href="/dashboard">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                Get Started Free
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
