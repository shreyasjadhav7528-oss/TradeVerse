import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, TrendingUp, Briefcase, TestTube, Activity, LogOut } from 'lucide-react';

export default function Layout({ setIsAuthenticated }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    navigate('/login');
  };

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/strategies', label: 'Strategies', icon: TrendingUp },
    { path: '/brokers', label: 'Brokers', icon: Briefcase },
    { path: '/backtest', label: 'Backtest', icon: TestTube },
    { path: '/trades', label: 'Trades', icon: Activity }
  ];

  return (
    <div style={{ minHeight: '100vh' }}>
      <nav style={{
        background: 'white',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div className="container" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '16px 20px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <TrendingUp size={32} style={{ color: '#667eea' }} />
            <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937' }}>
              AlgoTrade Pro
            </h1>
          </div>

          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            {navItems.map(item => (
              <NavLink
                key={item.path}
                to={item.path}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 16px',
                  borderRadius: '6px',
                  textDecoration: 'none',
                  color: isActive ? '#667eea' : '#6b7280',
                  background: isActive ? '#e0e7ff' : 'transparent',
                  fontWeight: 600,
                  fontSize: '14px',
                  transition: 'all 0.2s'
                })}
              >
                <item.icon size={18} />
                {item.label}
              </NavLink>
            ))}

            <button
              onClick={handleLogout}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 16px',
                borderRadius: '6px',
                border: 'none',
                background: '#fee2e2',
                color: '#dc2626',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '14px'
              }}
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </nav>

      <main className="container" style={{ paddingTop: '20px', paddingBottom: '40px' }}>
        <Outlet />
      </main>
    </div>
  );
}
