import { useState, useEffect } from 'react';
import { trades as tradesApi, strategies as strategiesApi, brokers as brokersApi } from '../api/client';
import { TrendingUp, TrendingDown, Activity, Target, DollarSign, Percent } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [strategies, setStrategies] = useState([]);
  const [connections, setConnections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const [statsRes, strategiesRes, connectionsRes] = await Promise.all([
        tradesApi.getStats(),
        strategiesApi.getAll(),
        brokersApi.getConnections()
      ]);

      setStats(statsRes.data);
      setStrategies(strategiesRes.data);
      setConnections(connectionsRes.data);
    } catch (error) {
      console.error('Failed to load dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="spinner"></div>;
  }

  const mockChartData = [
    { date: '2024-01', value: 100000 },
    { date: '2024-02', value: 102500 },
    { date: '2024-03', value: 105000 },
    { date: '2024-04', value: 103800 },
    { date: '2024-05', value: 108200 },
    { date: '2024-06', value: 112500 }
  ];

  const statCards = [
    {
      title: 'Total Trades',
      value: stats?.totalTrades || 0,
      icon: Activity,
      color: '#667eea',
      bgColor: '#e0e7ff'
    },
    {
      title: 'Win Rate',
      value: `${stats?.winRate || 0}%`,
      icon: Percent,
      color: '#10b981',
      bgColor: '#d1fae5'
    },
    {
      title: 'Total P&L',
      value: `$${stats?.totalPnL || 0}`,
      icon: DollarSign,
      color: stats?.totalPnL >= 0 ? '#10b981' : '#ef4444',
      bgColor: stats?.totalPnL >= 0 ? '#d1fae5' : '#fee2e2'
    },
    {
      title: 'Active Strategies',
      value: strategies.filter(s => s.status === 'active').length,
      icon: Target,
      color: '#f59e0b',
      bgColor: '#fef3c7'
    }
  ];

  return (
    <div>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '8px', color: 'white' }}>
          Dashboard
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.8)' }}>
          Monitor your algorithmic trading performance
        </p>
      </div>

      <div className="grid grid-4" style={{ marginBottom: '32px' }}>
        {statCards.map((card, index) => (
          <div key={index} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '8px' }}>
                  {card.title}
                </p>
                <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#1f2937' }}>
                  {card.value}
                </p>
              </div>
              <div style={{
                padding: '12px',
                borderRadius: '12px',
                background: card.bgColor
              }}>
                <card.icon size={24} style={{ color: card.color }} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '20px' }}>
            Portfolio Performance
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={mockChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="value" stroke="#667eea" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '20px' }}>
            Active Strategies
          </h2>
          {strategies.length === 0 ? (
            <p style={{ color: '#6b7280', textAlign: 'center', padding: '40px' }}>
              No strategies created yet
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {strategies.slice(0, 5).map(strategy => (
                <div key={strategy.id} style={{
                  padding: '16px',
                  background: '#f9fafb',
                  borderRadius: '8px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <p style={{ fontWeight: 600, marginBottom: '4px' }}>{strategy.name}</p>
                    <p style={{ fontSize: '12px', color: '#6b7280' }}>{strategy.symbol}</p>
                  </div>
                  <span className={`badge ${strategy.status === 'active' ? 'badge-success' : 'badge-warning'}`}>
                    {strategy.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="card" style={{ marginTop: '20px' }}>
        <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '20px' }}>
          Connected Brokers
        </h2>
        {connections.length === 0 ? (
          <p style={{ color: '#6b7280', textAlign: 'center', padding: '40px' }}>
            No brokers connected. Go to Brokers page to connect.
          </p>
        ) : (
          <div className="grid grid-3">
            {connections.map((conn, index) => (
              <div key={index} style={{
                padding: '16px',
                background: '#f9fafb',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: '#667eea',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: '18px'
                }}>
                  {conn.brokerName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p style={{ fontWeight: 600, textTransform: 'capitalize' }}>{conn.brokerName}</p>
                  <span className="badge badge-success">Connected</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
