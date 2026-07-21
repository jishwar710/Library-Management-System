import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  Bell, 
  Menu, 
  User, 
  Settings, 
  LogOut, 
  Check, 
  Trash2, 
  AlertTriangle,
  Info,
  CheckCircle,
  Command
} from 'lucide-react';

export default function TopNavbar({ 
  user, 
  notifications, 
  setNotifications, 
  setSidebarOpen, 
  onOpenSearch, 
  setActivePage,
  onLogout 
}) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const notifRef = useRef(null);
  const profileRef = useRef(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const getNotifIcon = (type) => {
    switch (type) {
      case 'warning': return <AlertTriangle size={16} className="text-amber-500" />;
      case 'success': return <CheckCircle size={16} className="text-emerald-500" />;
      default: return <Info size={16} className="text-blue-500" />;
    }
  };

  return (
    <header className="top-navbar">
      <div className="navbar-left">
        <button 
          className="mobile-toggle-btn"
          onClick={() => setSidebarOpen(prev => !prev)}
          aria-label="Toggle navigation sidebar"
        >
          <Menu size={22} />
        </button>

        {/* Global Search Bar */}
        <div className="search-bar-trigger" onClick={onOpenSearch}>
          <Search size={18} className="search-icon" />
          <span className="search-placeholder">Search books, students, ISBN, records...</span>
          <kbd className="search-shortcut">
            <Command size={11} /> K
          </kbd>
        </div>
      </div>

      <div className="navbar-right">
        {/* Notifications Popover */}
        <div className="nav-popover-container" ref={notifRef}>
          <button 
            className={`nav-icon-btn ${notifOpen ? 'active' : ''}`}
            onClick={() => setNotifOpen(!notifOpen)}
            aria-label="Notifications"
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="notif-badge-dot">{unreadCount}</span>
            )}
          </button>

          {notifOpen && (
            <div className="notif-dropdown mat-card fade-in">
              <div className="dropdown-header">
                <div className="flex-header">
                  <h4>Notifications</h4>
                  {unreadCount > 0 && (
                    <span className="badge badge-primary">{unreadCount} New</span>
                  )}
                </div>
                <div className="header-actions">
                  <button className="text-action-btn" onClick={markAllRead} title="Mark all read">
                    <Check size={14} /> Read
                  </button>
                  <button className="text-action-btn danger" onClick={clearNotifications} title="Clear all">
                    <Trash2 size={14} /> Clear
                  </button>
                </div>
              </div>

              <div className="dropdown-list">
                {notifications.length === 0 ? (
                  <div className="empty-state-dropdown">
                    <p>No new notifications</p>
                  </div>
                ) : (
                  notifications.map(n => (
                    <div key={n.id} className={`notif-item ${!n.read ? 'unread' : ''}`}>
                      <div className="notif-type-icon">{getNotifIcon(n.type)}</div>
                      <div className="notif-content">
                        <div className="notif-title">{n.title}</div>
                        <div className="notif-msg">{n.message}</div>
                        <div className="notif-time">{n.time}</div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Avatar Menu */}
        <div className="nav-popover-container" ref={profileRef}>
          <button 
            className="profile-trigger-btn"
            onClick={() => setProfileMenuOpen(!profileMenuOpen)}
          >
            <div className="avatar-wrapper">
              <img 
                src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"} 
                alt={user?.name || "User"} 
                className="user-avatar-img"
              />
              <span className="status-online-dot"></span>
            </div>
            <div className="user-meta-desktop">
              <span className="user-name">{user?.name || "Dr. Vance"}</span>
              <span className="user-role-badge">{user?.role || "Admin"}</span>
            </div>
          </button>

          {profileMenuOpen && (
            <div className="profile-dropdown mat-card fade-in">
              <div className="profile-dropdown-user">
                <img 
                  src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"} 
                  alt={user?.name}
                  className="dropdown-avatar" 
                />
                <div>
                  <div className="font-semibold text-sm">{user?.name}</div>
                  <div className="text-xs text-muted">{user?.email}</div>
                  <span className="badge badge-primary mt-1">{user?.department}</span>
                </div>
              </div>
              
              <div className="dropdown-divider"></div>

              <button 
                className="dropdown-menu-item"
                onClick={() => { setActivePage('profile'); setProfileMenuOpen(false); }}
              >
                <User size={16} /> My Profile
              </button>

              <button 
                className="dropdown-menu-item"
                onClick={() => { setActivePage('settings'); setProfileMenuOpen(false); }}
              >
                <Settings size={16} /> System Settings
              </button>

              <div className="dropdown-divider"></div>

              <button 
                className="dropdown-menu-item danger"
                onClick={onLogout}
              >
                <LogOut size={16} /> Sign Out
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .top-navbar {
          height: var(--topbar-height);
          background-color: var(--bg-topbar);
          border-bottom: 1px solid var(--border-color);
          padding: 0 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: sticky;
          top: 0;
          z-index: 40;
          box-shadow: var(--shadow-sm);
        }

        .navbar-left {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          flex: 1;
          max-width: 600px;
        }

        .mobile-toggle-btn {
          display: none;
          background: none;
          border: none;
          color: var(--text-main);
          padding: 0.5rem;
          border-radius: var(--radius-md);
          cursor: pointer;
        }

        .mobile-toggle-btn:hover {
          background-color: var(--bg-hover);
        }

        .search-bar-trigger {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          width: 100%;
          max-width: 460px;
          padding: 0.625rem 1rem;
          background-color: var(--bg-app);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-full);
          color: var(--text-muted);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .search-bar-trigger:hover {
          border-color: var(--primary);
          background-color: var(--bg-surface);
          box-shadow: var(--shadow-sm);
        }

        .search-icon {
          color: var(--text-muted);
        }

        .search-placeholder {
          font-size: 0.84rem;
          flex: 1;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .search-shortcut {
          display: flex;
          align-items: center;
          gap: 2px;
          font-family: inherit;
          font-size: 0.7rem;
          font-weight: 700;
          background-color: var(--bg-surface);
          border: 1px solid var(--border-color);
          padding: 0.15rem 0.4rem;
          border-radius: var(--radius-sm);
          color: var(--text-muted);
        }

        .navbar-right {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .nav-popover-container {
          position: relative;
        }

        .nav-icon-btn {
          width: 40px;
          height: 40px;
          border-radius: var(--radius-full);
          border: 1px solid var(--border-color);
          background-color: var(--bg-surface);
          color: var(--text-main);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          position: relative;
          transition: all var(--transition-fast);
        }

        .nav-icon-btn:hover, .nav-icon-btn.active {
          background-color: var(--bg-hover);
          color: var(--primary);
          border-color: var(--primary-light);
        }

        .notif-badge-dot {
          position: absolute;
          top: -2px;
          right: -2px;
          background-color: var(--danger);
          color: white;
          font-size: 0.65rem;
          font-weight: 700;
          height: 18px;
          min-width: 18px;
          padding: 0 4px;
          border-radius: var(--radius-full);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid var(--bg-surface);
        }

        .notif-dropdown {
          position: absolute;
          right: 0;
          top: calc(100% + 10px);
          width: 360px;
          padding: 0;
          overflow: hidden;
          z-index: 100;
        }

        .dropdown-header {
          padding: 1rem;
          border-bottom: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          background-color: var(--bg-hover);
        }

        .flex-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .header-actions {
          display: flex;
          gap: 0.75rem;
        }

        .text-action-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          background: none;
          border: none;
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--primary);
          cursor: pointer;
        }

        .text-action-btn.danger {
          color: var(--danger);
        }

        .dropdown-list {
          max-height: 320px;
          overflow-y: auto;
        }

        .empty-state-dropdown {
          padding: 2rem;
          text-align: center;
          color: var(--text-muted);
          font-size: 0.85rem;
        }

        .notif-item {
          display: flex;
          gap: 0.75rem;
          padding: 0.875rem 1rem;
          border-bottom: 1px solid var(--border-color);
          transition: background-color var(--transition-fast);
        }

        .notif-item.unread {
          background-color: var(--primary-light);
        }

        .notif-item:hover {
          background-color: var(--bg-hover);
        }

        .notif-content {
          flex: 1;
        }

        .notif-title {
          font-size: 0.8125rem;
          font-weight: 600;
          color: var(--text-main);
        }

        .notif-msg {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-top: 0.15rem;
        }

        .notif-time {
          font-size: 0.6875rem;
          color: var(--text-light);
          margin-top: 0.35rem;
        }

        .profile-trigger-btn {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.25rem;
          border-radius: var(--radius-full);
        }

        .avatar-wrapper {
          position: relative;
        }

        .user-avatar-img {
          width: 40px;
          height: 40px;
          border-radius: var(--radius-full);
          object-fit: cover;
          border: 2px solid var(--primary-light);
        }

        .status-online-dot {
          position: absolute;
          bottom: 2px;
          right: 2px;
          width: 10px;
          height: 10px;
          background-color: var(--success);
          border: 2px solid var(--bg-surface);
          border-radius: 50%;
        }

        .user-meta-desktop {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .user-name {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-main);
          line-height: 1.1;
        }

        .user-role-badge {
          font-size: 0.7rem;
          color: var(--primary);
          font-weight: 600;
        }

        .profile-dropdown {
          position: absolute;
          right: 0;
          top: calc(100% + 10px);
          width: 240px;
          padding: 0.75rem 0;
          z-index: 100;
        }

        .profile-dropdown-user {
          padding: 0.5rem 1rem 0.75rem 1rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .dropdown-avatar {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          object-fit: cover;
        }

        .dropdown-divider {
          height: 1px;
          background-color: var(--border-color);
          margin: 0.5rem 0;
        }

        .dropdown-menu-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          width: 100%;
          padding: 0.625rem 1rem;
          background: none;
          border: none;
          color: var(--text-main);
          font-family: inherit;
          font-size: 0.84rem;
          font-weight: 500;
          cursor: pointer;
          transition: background-color var(--transition-fast);
        }

        .dropdown-menu-item:hover {
          background-color: var(--bg-hover);
        }

        .dropdown-menu-item.danger {
          color: var(--danger);
        }

        .dropdown-menu-item.danger:hover {
          background-color: var(--danger-light);
        }

        @media (max-width: 1024px) {
          .top-navbar {
            padding: 0 1rem;
          }
          .mobile-toggle-btn {
            display: block;
          }
          .user-meta-desktop {
            display: none;
          }
          .search-placeholder {
            display: none;
          }
          .search-bar-trigger {
            width: auto;
            padding: 0.625rem;
          }
          .search-shortcut {
            display: none;
          }
        }
      `}</style>
    </header>
  );
}
