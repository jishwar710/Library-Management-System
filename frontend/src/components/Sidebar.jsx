import React from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Layers, 
  ArrowLeftRight, 
  Users, 
  User, 
  Settings, 
  LogOut,
  Library,
  ChevronRight,
  X
} from 'lucide-react';

export default function Sidebar({ 
  activePage, 
  setActivePage, 
  sidebarOpen, 
  setSidebarOpen,
  overdueCount = 0,
  onLogout 
}) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'books', label: 'Books Catalog', icon: BookOpen },
    { id: 'categories', label: 'Categories', icon: Layers },
    { 
      id: 'borrow', 
      label: 'Borrow Records', 
      icon: ArrowLeftRight,
      badge: overdueCount > 0 ? `${overdueCount} Overdue` : null,
      badgeType: 'warning'
    },
    { id: 'users', label: 'Users & Members', icon: Users },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {sidebarOpen && (
        <div 
          className="sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.5)',
            backdropFilter: 'blur(4px)',
            zIndex: 49
          }}
        />
      )}

      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="brand-logo">
            <div className="brand-icon">
              <Library className="w-6 h-6 text-white" size={24} />
            </div>
            <div className="brand-info">
              <span className="brand-title">AuraLib</span>
              <span className="brand-subtitle">University Library</span>
            </div>
          </div>
          <button 
            className="mobile-close-btn"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-group-label">MAIN MENU</div>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                className={`nav-item ${isActive ? 'active' : ''}`}
                onClick={() => {
                  setActivePage(item.id);
                  setSidebarOpen(false);
                }}
              >
                <div className="nav-item-left">
                  <Icon size={20} className="nav-icon" />
                  <span className="nav-label">{item.label}</span>
                </div>
                {item.badge ? (
                  <span className={`nav-badge badge-${item.badgeType}`}>
                    {item.badge}
                  </span>
                ) : (
                  isActive && <ChevronRight size={16} className="active-indicator" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="system-version">
            <span>AuraLib v2.5 • Material UI</span>
          </div>
          <button className="logout-btn" onClick={onLogout}>
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <style>{`
        .sidebar {
          width: var(--sidebar-width);
          background-color: var(--bg-sidebar);
          border-right: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          height: 100vh;
          position: sticky;
          top: 0;
          z-index: 50;
          transition: transform var(--transition-normal);
        }

        .sidebar-header {
          height: var(--topbar-height);
          padding: 0 1.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--border-color);
        }

        .brand-logo {
          display: flex;
          align-items: center;
          gap: 0.875rem;
        }

        .brand-icon {
          width: 40px;
          height: 40px;
          border-radius: var(--radius-md);
          background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 10px rgba(25, 118, 210, 0.3);
        }

        .brand-info {
          display: flex;
          flex-direction: column;
        }

        .brand-title {
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--text-main);
          line-height: 1.1;
          letter-spacing: -0.02em;
        }

        .brand-subtitle {
          font-size: 0.7rem;
          font-weight: 500;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .mobile-close-btn {
          display: none;
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 0.5rem;
          border-radius: var(--radius-md);
        }

        .mobile-close-btn:hover {
          background-color: var(--bg-hover);
          color: var(--text-main);
        }

        .sidebar-nav {
          flex: 1;
          padding: 1.5rem 1rem;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 0.375rem;
        }

        .nav-group-label {
          font-size: 0.6875rem;
          font-weight: 700;
          color: var(--text-light);
          padding: 0.5rem 0.75rem;
          letter-spacing: 0.08em;
        }

        .nav-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          padding: 0.75rem 1rem;
          border-radius: var(--radius-md);
          border: none;
          background: transparent;
          color: var(--text-muted);
          font-family: inherit;
          font-size: 0.875rem;
          font-weight: 500;
          cursor: pointer;
          transition: all var(--transition-fast);
          text-align: left;
        }

        .nav-item-left {
          display: flex;
          align-items: center;
          gap: 0.875rem;
        }

        .nav-icon {
          color: var(--text-muted);
          transition: color var(--transition-fast);
        }

        .nav-item:hover {
          background-color: var(--bg-hover);
          color: var(--text-main);
        }

        .nav-item:hover .nav-icon {
          color: var(--primary);
        }

        .nav-item.active {
          background-color: var(--primary-light);
          color: var(--primary-dark);
          font-weight: 600;
        }

        .nav-item.active .nav-icon {
          color: var(--primary);
        }

        .nav-badge {
          font-size: 0.6875rem;
          padding: 0.15rem 0.5rem;
          border-radius: var(--radius-full);
          font-weight: 700;
        }

        .nav-badge.badge-warning {
          background-color: var(--warning-light);
          color: var(--warning-text);
        }

        .active-indicator {
          color: var(--primary);
        }

        .sidebar-footer {
          padding: 1.25rem 1rem;
          border-top: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .system-version {
          font-size: 0.7rem;
          color: var(--text-light);
          text-align: center;
        }

        .logout-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.625rem;
          width: 100%;
          padding: 0.625rem;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
          background-color: var(--bg-surface);
          color: var(--danger-text);
          font-family: inherit;
          font-size: 0.84rem;
          font-weight: 600;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .logout-btn:hover {
          background-color: var(--danger-light);
          border-color: var(--danger-light);
        }

        @media (max-width: 1024px) {
          .sidebar {
            position: fixed;
            top: 0;
            left: 0;
            bottom: 0;
            transform: translateX(-100%);
            box-shadow: var(--shadow-xl);
          }

          .sidebar.open {
            transform: translateX(0);
          }

          .mobile-close-btn {
            display: block;
          }
        }
      `}</style>
    </>
  );
}
