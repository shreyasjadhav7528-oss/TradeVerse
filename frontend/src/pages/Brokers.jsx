import { useState, useEffect } from 'react';
import { brokers as brokersApi } from '../api/client';
import { Globe, CheckCircle, XCircle, Plus } from 'lucide-react';

export default function Brokers() {
  const [supportedBrokers, setSupportedBrokers] = useState({ indian: [], forex: [] });
  const [connections, setConnections] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedBroker, setSelectedBroker] = useState(null);
  const [credentials, setCredentials] = useState({});
  const [loading, setLoading] = useState(true);
  const [connecting, setConnecting] = useState(false);

  useEffect(() => {
    loadBrokers();
  }, []);

  const loadBrokers = async () => {
    try {
      const [supportedRes, connectionsRes] = await Promise.all([
        brokersApi.getSupportedBrokers(),
        brokersApi.getConnections()
      ]);
      setSupportedBrokers(supportedRes.data);
      setConnections(connectionsRes.data);
    } catch (error) {
      console.error('Failed to load brokers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleConnect = async (broker) => {
    if (broker.status !== 'active') {
      alert(`${broker.name} integration coming soon!`);
      return;
    }

    setSelectedBroker(broker);
    setCredentials({});
    setShowModal(true);
  };

  const submitConnection = async () => {
    setConnecting(true);
    try {
      await brokersApi.connect(selectedBroker.id, credentials);
      alert(`Successfully connected to ${selectedBroker.name}!`);
      setShowModal(false);
      loadBrokers();
    } catch (error) {
      alert(error.response?.data?.error || 'Connection failed');
    } finally {
      setConnecting(false);
    }
  };

  const handleDisconnect = async (brokerName) => {
    if (!confirm(`Disconnect from ${brokerName}?`)) return;

    try {
      await brokersApi.disconnect(brokerName);
      alert('Disconnected successfully');
      loadBrokers();
    } catch (error) {
      alert('Disconnect failed');
    }
  };

  if (loading) {
    return <div className="spinner"></div>;
  }

  const isConnected = (brokerId) => {
    return connections.some(c => c.brokerName === brokerId);
  };

  return (
    <div>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '8px', color: 'white' }}>
          Brokers
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.8)' }}>
          Connect to multiple brokers for Indian and Forex markets
        </p>
      </div>

      <div className="card" style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Globe size={24} />
          Indian Brokers
        </h2>
        <div className="grid grid-2">
          {supportedBrokers.indian.map(broker => (
            <div key={broker.id} style={{
              padding: '20px',
              border: '2px solid #e5e7eb',
              borderRadius: '12px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              transition: 'all 0.2s'
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: 'bold' }}>{broker.name}</h3>
                  {isConnected(broker.id) && (
                    <CheckCircle size={20} style={{ color: '#10b981' }} />
                  )}
                </div>
                <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '8px' }}>
                  Markets: {broker.markets.join(', ')}
                </p>
                <span className={`badge ${broker.status === 'active' ? 'badge-success' : 'badge-warning'}`}>
                  {broker.status === 'active' ? 'Available' : 'Coming Soon'}
                </span>
              </div>
              {isConnected(broker.id) ? (
                <button
                  onClick={() => handleDisconnect(broker.id)}
                  className="btn btn-danger"
                >
                  Disconnect
                </button>
              ) : (
                <button
                  onClick={() => handleConnect(broker)}
                  className="btn btn-primary"
                  disabled={broker.status !== 'active'}
                >
                  <Plus size={16} style={{ marginRight: '4px' }} />
                  Connect
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Globe size={24} />
          Forex Brokers
        </h2>
        <div className="grid grid-2">
          {supportedBrokers.forex.map(broker => (
            <div key={broker.id} style={{
              padding: '20px',
              border: '2px solid #e5e7eb',
              borderRadius: '12px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: 'bold' }}>{broker.name}</h3>
                  {isConnected(broker.id) && (
                    <CheckCircle size={20} style={{ color: '#10b981' }} />
                  )}
                </div>
                <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '8px' }}>
                  Markets: {broker.markets.join(', ')}
                </p>
                <span className={`badge ${broker.status === 'active' ? 'badge-success' : 'badge-warning'}`}>
                  {broker.status === 'active' ? 'Available' : 'Coming Soon'}
                </span>
              </div>
              {isConnected(broker.id) ? (
                <button
                  onClick={() => handleDisconnect(broker.id)}
                  className="btn btn-danger"
                >
                  Disconnect
                </button>
              ) : (
                <button
                  onClick={() => handleConnect(broker)}
                  className="btn btn-primary"
                  disabled={broker.status !== 'active'}
                >
                  <Plus size={16} style={{ marginRight: '4px' }} />
                  Connect
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '24px' }}>
              Connect to {selectedBroker.name}
            </h2>

            <div style={{ marginBottom: '16px' }}>
              <label className="label">API Key</label>
              <input
                type="text"
                className="input"
                placeholder="Enter your API key"
                onChange={(e) => setCredentials({ ...credentials, apiKey: e.target.value })}
              />
            </div>

            {selectedBroker.id === 'zerodha' && (
              <>
                <div style={{ marginBottom: '16px' }}>
                  <label className="label">API Secret</label>
                  <input
                    type="password"
                    className="input"
                    placeholder="Enter your API secret"
                    onChange={(e) => setCredentials({ ...credentials, apiSecret: e.target.value })}
                  />
                </div>
                <div style={{ marginBottom: '16px' }}>
                  <label className="label">Access Token (Optional for demo)</label>
                  <input
                    type="text"
                    className="input"
                    placeholder="Enter access token"
                    onChange={(e) => setCredentials({ ...credentials, accessToken: e.target.value })}
                  />
                </div>
              </>
            )}

            {selectedBroker.id === 'oanda' && (
              <div style={{ marginBottom: '16px' }}>
                <label className="label">Account ID</label>
                <input
                  type="text"
                  className="input"
                  placeholder="Enter your account ID"
                  onChange={(e) => setCredentials({ ...credentials, accountId: e.target.value })}
                />
              </div>
            )}

            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
              <button
                onClick={submitConnection}
                className="btn btn-primary"
                disabled={connecting}
                style={{ flex: 1 }}
              >
                {connecting ? 'Connecting...' : 'Connect'}
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="btn btn-secondary"
                style={{ flex: 1 }}
              >
                Cancel
              </button>
            </div>

            <div style={{
              marginTop: '20px',
              padding: '12px',
              background: '#fef3c7',
              borderRadius: '8px',
              fontSize: '12px',
              color: '#92400e'
            }}>
              Note: For demo purposes, you can connect without actual credentials. Real broker integration requires valid API keys.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
