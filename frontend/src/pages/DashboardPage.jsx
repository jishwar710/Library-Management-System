import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  BookCheck, 
  ArrowLeftRight, 
  Users, 
  PlusCircle, 
  UserPlus, 
  RotateCcw, 
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  Loader2,
  RefreshCw
} from 'lucide-react';
import StatCard from '../components/StatCard';
import { dashboardService } from '../services/dashboardService';

import SkeletonLoader from '../components/SkeletonLoader';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';

export default function DashboardPage({ 
  onQuickAction, 
  onNavigate 
}) {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStats = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await dashboardService.getStats();
      if (res.data) {
        setStats(res.data);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch live dashboard statistics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const totalBooks = stats?.total_books || 0;
  const availableBooks = stats?.available_books || 0;
  const borrowedBooks = stats?.borrowed_books || 0;
  const totalStudents = stats?.total_students || 0;
  const overdueCount = stats?.overdue_books || 0;
  const recentActivity = stats?.recent_activity || [];

  // Monthly trends representation
  const monthsData = [
    { month: 'Jan', count: 120 },
    { month: 'Feb', count: 185 },
    { month: 'Mar', count: 240 },
    { month: 'Apr', count: 210 },
    { month: 'May', count: 195 },
    { month: 'Jun', count: 310 },
    { month: 'Jul', count: Math.max(285, borrowedBooks * 15) }
  ];
  const maxMonthCount = Math.max(...monthsData.map(m => m.count));

  return (
    <div className="dashboard-page fade-in">
      {/* Dashboard Top Header */}
      <div className="page-header-row">
        <div>
          <h1 className="h1">Library Dashboard</h1>
          <p className="text-body">Welcome back! Here is what's happening across the library system today.</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-outline btn-sm" onClick={fetchStats} title="Refresh data" aria-label="Refresh stats">
            <RefreshCw size={14} className={loading ? 'spin-icon' : ''} /> Refresh
          </button>
          <button className="btn btn-outline btn-sm" onClick={() => onNavigate('borrow')} aria-label="View overdue alerts">
            <Clock size={16} /> View {overdueCount} Overdue Alerts
          </button>
          <button className="btn btn-primary" onClick={() => onQuickAction('issue')}>
            <ArrowLeftRight size={18} /> Issue New Book
          </button>
        </div>
      </div>

      {error && !stats && (
        <ErrorState 
          title="Failed to load dashboard metrics"
          message={error}
          onRetry={fetchStats}
        />
      )}

      {/* KPI Stats Grid */}
      {loading && !stats ? (
        <div className="loading-state-container mat-card p-12 text-center" style={{ padding: '4rem', textAlign: 'center' }}>
          <Loader2 size={36} className="spin-icon text-primary" style={{ margin: '0 auto 1rem auto' }} />
          <p className="text-muted font-medium">Loading live dashboard metrics from backend...</p>
        </div>
      ) : (
        <>
          {/* 4 Core Stat Cards */}
          <div className="grid-4 mb-6">
            <StatCard 
              title="Total Books" 
              value={totalBooks} 
              icon={BookOpen} 
              trend={12} 
              trendLabel="vs last month"
              color="primary"
              progress={85}
            />
            <StatCard 
              title="Available Books" 
              value={availableBooks} 
              icon={BookCheck} 
              trend={8} 
              trendLabel="ready to issue"
              color="success"
              progress={totalBooks > 0 ? Math.round((availableBooks / totalBooks) * 100) : 100}
            />
            <StatCard 
              title="Borrowed Books" 
              value={borrowedBooks} 
              icon={ArrowLeftRight} 
              trend={-3} 
              trendLabel="currently out"
              color="warning"
              progress={totalBooks > 0 ? Math.round((borrowedBooks / totalBooks) * 100) : 0}
            />
            <StatCard 
              title="Total Students" 
              value={totalStudents} 
              icon={Users} 
              trend={15} 
              trendLabel="registered users"
              color="info"
              progress={92}
            />
          </div>

          {/* Quick Actions Panel */}
          <div className="quick-actions-card mat-card mb-6">
            <div className="card-header">
              <h3>Quick Actions</h3>
              <span className="text-xs text-muted">Instant workflows for library staff</span>
            </div>
            <div className="quick-buttons-grid">
              <button className="action-tile" onClick={() => onQuickAction('issue')}>
                <div className="tile-icon primary"><ArrowLeftRight size={22} /></div>
                <div className="tile-text">
                  <span className="tile-title">Issue Book</span>
                  <span className="tile-desc">Assign book to student</span>
                </div>
              </button>

              <button className="action-tile" onClick={() => onQuickAction('addBook')}>
                <div className="tile-icon success"><PlusCircle size={22} /></div>
                <div className="tile-text">
                  <span className="tile-title">Add New Book</span>
                  <span className="tile-desc">Catalog new title</span>
                </div>
              </button>

              <button className="action-tile" onClick={() => onQuickAction('addUser')}>
                <div className="tile-icon info"><UserPlus size={22} /></div>
                <div className="tile-text">
                  <span className="tile-title">Register Member</span>
                  <span className="tile-desc">Add student or faculty</span>
                </div>
              </button>

              <button className="action-tile" onClick={() => onQuickAction('returnBook')}>
                <div className="tile-icon warning"><RotateCcw size={22} /></div>
                <div className="tile-text">
                  <span className="tile-title">Quick Return</span>
                  <span className="tile-desc">Process returned copy</span>
                </div>
              </button>
            </div>
          </div>

          {/* Analytics Visual Charts Row */}
          <div className="grid-2 mb-6">
            {/* Monthly Borrowing Trend Bar Chart */}
            <div className="mat-card chart-card">
              <div className="card-header">
                <div>
                  <h3>Borrowing Trends</h3>
                  <p className="text-body text-xs">Monthly total books checked out</p>
                </div>
                <span className="badge badge-primary"><TrendingUp size={12} /> +18.4%</span>
              </div>

              <div className="bar-chart-container">
                {monthsData.map(item => {
                  const heightPercent = Math.round((item.count / maxMonthCount) * 100);
                  return (
                    <div key={item.month} className="bar-column">
                      <div className="bar-tooltip">{item.count} books</div>
                      <div className="bar-track">
                        <div 
                          className="bar-fill" 
                          style={{ height: `${heightPercent}%` }}
                        />
                      </div>
                      <span className="bar-label">{item.month}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quick Metrics Breakdown */}
            <div className="mat-card category-breakdown-card">
              <div className="card-header">
                <div>
                  <h3>System Status Metrics</h3>
                  <p className="text-body text-xs">Real-time status overview</p>
                </div>
                <button className="text-action-btn" onClick={() => onNavigate('books')}>View Catalog</button>
              </div>

              <div className="category-progress-list">
                <div className="cat-progress-item">
                  <div className="cat-info">
                    <span className="cat-name">Available Book Stock</span>
                    <span className="cat-count">{availableBooks} / {stats?.total_physical_copies || totalBooks} copies</span>
                  </div>
                  <div className="progress-bar-container">
                    <div className="progress-bar-fill color-primary" style={{ width: `${stats?.total_physical_copies ? Math.round((availableBooks / stats.total_physical_copies) * 100) : 100}%` }} />
                  </div>
                </div>

                <div className="cat-progress-item">
                  <div className="cat-info">
                    <span className="cat-name">Active Student Borrowers</span>
                    <span className="cat-count">{totalStudents} registered</span>
                  </div>
                  <div className="progress-bar-container">
                    <div className="progress-bar-fill color-info" style={{ width: '85%' }} />
                  </div>
                </div>

                <div className="cat-progress-item">
                  <div className="cat-info">
                    <span className="cat-name">Librarians & Staff</span>
                    <span className="cat-count">{stats?.total_librarians || 0} staff active</span>
                  </div>
                  <div className="progress-bar-container">
                    <div className="progress-bar-fill color-success" style={{ width: '100%' }} />
                  </div>
                </div>

                <div className="cat-progress-item">
                  <div className="cat-info">
                    <span className="cat-name">Overdue Books Warning</span>
                    <span className="cat-count">{overdueCount} books overdue</span>
                  </div>
                  <div className="progress-bar-container">
                    <div className="progress-bar-fill color-warning" style={{ width: `${overdueCount > 0 ? 100 : 0}%`, backgroundColor: '#ef4444' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Borrow Activity Table */}
          <div className="mat-card">
            <div className="card-header border-b">
              <div>
                <h3>Recent Borrow Activity</h3>
                <p className="text-body text-xs">Real-time circulation log from Django backend</p>
              </div>
              <button className="btn btn-outline btn-sm" onClick={() => onNavigate('borrow')}>
                View All Records
              </button>
            </div>

            <div className="table-container">
              <table className="mat-table">
                <thead>
                  <tr>
                    <th>Record ID</th>
                    <th>Book Title</th>
                    <th>Student / Borrower</th>
                    <th>Borrow Date</th>
                    <th>Due Date</th>
                    <th>Status</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentActivity.length === 0 ? (
                    <tr>
                      <td colSpan={7} style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                        No recent borrow records logged yet.
                      </td>
                    </tr>
                  ) : (
                    recentActivity.map(rec => (
                      <tr key={rec.id}>
                        <td className="font-semibold">#REC-{rec.id}</td>
                        <td>
                          <div className="font-semibold text-main">{rec.book_title}</div>
                        </td>
                        <td>
                          <div className="font-medium">{rec.student_name}</div>
                          <div className="text-xs text-muted">{rec.student_email}</div>
                        </td>
                        <td>{rec.borrow_date}</td>
                        <td>{rec.due_date}</td>
                        <td>
                          <span className={`badge ${rec.status === 'Overdue' ? 'badge-danger' : rec.status === 'Borrowed' ? 'badge-warning' : 'badge-success'}`}>
                            {rec.status === 'Overdue' && <AlertCircle size={12} />}
                            {rec.status === 'Returned' && <CheckCircle2 size={12} />}
                            {rec.status}
                          </span>
                        </td>
                        <td style={{ textAlign: 'right' }}>
                          {rec.status !== 'Returned' && (
                            <button 
                              className="btn btn-secondary btn-sm"
                              onClick={() => onQuickAction('returnRecord', rec)}
                            >
                              Return
                            </button>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      <style>{`
        .page-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.75rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .mb-6 { margin-bottom: 1.5rem; }

        .card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 1rem;
        }

        .card-header.border-b {
          border-bottom: 1px solid var(--border-color);
          margin-bottom: 1rem;
        }

        .quick-buttons-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
          margin-top: 0.5rem;
        }

        .action-tile {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
          background-color: var(--bg-surface);
          cursor: pointer;
          transition: all var(--transition-fast);
          text-align: left;
        }

        .action-tile:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
          border-color: var(--primary-light);
        }

        .tile-icon {
          width: 44px;
          height: 44px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .tile-icon.primary { background-color: rgba(25, 118, 210, 0.1); color: var(--primary); }
        .tile-icon.success { background-color: rgba(46, 125, 50, 0.1); color: var(--success); }
        .tile-icon.info { background-color: rgba(2, 136, 209, 0.1); color: var(--info); }
        .tile-icon.warning { background-color: rgba(237, 108, 2, 0.1); color: var(--warning); }

        .tile-title {
          display: block;
          font-weight: 700;
          font-size: 0.9375rem;
          color: var(--text-main);
        }

        .tile-desc {
          display: block;
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .bar-chart-container {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          height: 180px;
          padding-top: 1.5rem;
          gap: 0.5rem;
        }

        .bar-column {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          height: 100%;
          position: relative;
        }

        .bar-tooltip {
          position: absolute;
          top: -24px;
          font-size: 0.6875rem;
          font-weight: 700;
          color: var(--text-muted);
          opacity: 0;
          transition: opacity var(--transition-fast);
        }

        .bar-column:hover .bar-tooltip {
          opacity: 1;
        }

        .bar-track {
          flex: 1;
          width: 100%;
          max-width: 32px;
          background-color: var(--bg-hover);
          border-radius: var(--radius-sm);
          display: flex;
          align-items: flex-end;
          overflow: hidden;
        }

        .bar-fill {
          width: 100%;
          background: linear-gradient(180deg, var(--primary) 0%, var(--primary-dark) 100%);
          border-radius: var(--radius-sm);
          transition: height 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .bar-label {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-muted);
          margin-top: 0.5rem;
        }

        .category-progress-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-top: 0.5rem;
        }

        .cat-info {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.8125rem;
          margin-bottom: 0.35rem;
        }

        .cat-name { font-weight: 600; color: var(--text-main); }
        .cat-count { color: var(--text-muted); font-size: 0.75rem; }

        .progress-bar-container {
          height: 8px;
          background-color: var(--bg-hover);
          border-radius: 4px;
          overflow: hidden;
        }

        .progress-bar-fill {
          height: 100%;
          border-radius: 4px;
          transition: width 0.6s ease;
        }

        .progress-bar-fill.color-primary { background-color: var(--primary); }
        .progress-bar-fill.color-info { background-color: var(--info); }
        .progress-bar-fill.color-success { background-color: var(--success); }
        .progress-bar-fill.color-warning { background-color: var(--warning); }

        .spin-icon {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
