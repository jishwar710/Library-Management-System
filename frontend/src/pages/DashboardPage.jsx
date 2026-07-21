import React from 'react';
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
  AlertCircle
} from 'lucide-react';
import StatCard from '../components/StatCard';

export default function DashboardPage({ 
  books = [], 
  users = [], 
  records = [], 
  onQuickAction, 
  onNavigate 
}) {
  const totalBooks = books.reduce((acc, b) => acc + (b.totalCopies || 1), 0);
  const availableBooks = books.reduce((acc, b) => acc + (b.availableCopies || 0), 0);
  const borrowedBooks = totalBooks - availableBooks;
  const totalStudents = users.filter(u => u.role === 'Student').length;
  const overdueCount = records.filter(r => r.status === 'Overdue').length;

  const recentActivity = records.slice(0, 5);

  // Category breakdown calculation for Doughnut visualization
  const categoryMap = {};
  books.forEach(b => {
    categoryMap[b.category] = (categoryMap[b.category] || 0) + b.totalCopies;
  });
  const categoriesList = Object.entries(categoryMap).map(([name, count]) => ({ name, count }));

  // Monthly trends mock data bar percentages
  const monthsData = [
    { month: 'Jan', count: 120 },
    { month: 'Feb', count: 185 },
    { month: 'Mar', count: 240 },
    { month: 'Apr', count: 210 },
    { month: 'May', count: 195 },
    { month: 'Jun', count: 310 },
    { month: 'Jul', count: 285 }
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
          <button className="btn btn-outline btn-sm" onClick={() => onNavigate('borrow')}>
            <Clock size={16} /> View {overdueCount} Overdue Alerts
          </button>
          <button className="btn btn-primary" onClick={() => onQuickAction('issue')}>
            <ArrowLeftRight size={18} /> Issue New Book
          </button>
        </div>
      </div>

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
          progress={Math.round((availableBooks / totalBooks) * 100)}
        />
        <StatCard 
          title="Borrowed Books" 
          value={borrowedBooks} 
          icon={ArrowLeftRight} 
          trend={-3} 
          trendLabel="currently out"
          color="warning"
          progress={Math.round((borrowedBooks / totalBooks) * 100)}
        />
        <StatCard 
          title="Total Students" 
          value={totalStudents} 
          icon={Users} 
          trend={15} 
          trendLabel="active borrowers"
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

        {/* Category Breakdown Progress Grid */}
        <div className="mat-card category-breakdown-card">
          <div className="card-header">
            <div>
              <h3>Popular Categories</h3>
              <p className="text-body text-xs">Book allocation across academic fields</p>
            </div>
            <button className="text-action-btn" onClick={() => onNavigate('categories')}>View All</button>
          </div>

          <div className="category-progress-list">
            {categoriesList.slice(0, 5).map(cat => {
              const percent = Math.round((cat.count / totalBooks) * 100);
              return (
                <div key={cat.name} className="cat-progress-item">
                  <div className="cat-info">
                    <span className="cat-name">{cat.name}</span>
                    <span className="cat-count">{cat.count} copies ({percent}%)</span>
                  </div>
                  <div className="progress-bar-container">
                    <div className="progress-bar-fill color-primary" style={{ width: `${percent}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Borrow Activity Table */}
      <div className="mat-card">
        <div className="card-header border-b">
          <div>
            <h3>Recent Borrow Activity</h3>
            <p className="text-body text-xs">Real-time circulation log</p>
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
                <th>Issue Date</th>
                <th>Due Date</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {recentActivity.map(rec => (
                <tr key={rec.id}>
                  <td className="font-semibold">{rec.id}</td>
                  <td>
                    <div className="font-semibold text-main">{rec.bookTitle}</div>
                    <div className="text-xs text-muted">ISBN: {rec.bookIsbn}</div>
                  </td>
                  <td>
                    <div className="font-medium">{rec.userName}</div>
                    <div className="text-xs text-muted">{rec.userEmail}</div>
                  </td>
                  <td>{rec.issueDate}</td>
                  <td>{rec.dueDate}</td>
                  <td>
                    <span className={`badge ${rec.status === 'Overdue' ? 'badge-danger' : rec.status === 'Issued' ? 'badge-warning' : 'badge-success'}`}>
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
              ))}
            </tbody>
          </table>
        </div>
      </div>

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
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
        }

        .action-tile {
          display: flex;
          align-items: center;
          gap: 0.875rem;
          padding: 1rem;
          background-color: var(--bg-app);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all var(--transition-fast);
          text-align: left;
        }

        .action-tile:hover {
          background-color: var(--bg-surface);
          border-color: var(--primary);
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }

        .tile-icon {
          width: 44px;
          height: 44px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .tile-icon.primary { background: var(--primary-light); color: var(--primary); }
        .tile-icon.success { background: var(--success-light); color: var(--success-text); }
        .tile-icon.info { background: var(--info-light); color: var(--secondary); }
        .tile-icon.warning { background: var(--warning-light); color: var(--warning-text); }

        .tile-text {
          display: flex;
          flex-direction: column;
        }

        .tile-title {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-main);
        }

        .tile-desc {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .bar-chart-container {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          height: 180px;
          padding-top: 2rem;
          gap: 0.75rem;
        }

        .bar-column {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          height: 100%;
          position: relative;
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
          transition: height 0.6s ease-out;
        }

        .bar-column:hover .bar-fill {
          background: var(--primary-hover);
        }

        .bar-tooltip {
          position: absolute;
          top: -24px;
          font-size: 0.6875rem;
          font-weight: 700;
          background-color: var(--text-main);
          color: var(--bg-surface);
          padding: 0.15rem 0.4rem;
          border-radius: var(--radius-sm);
          opacity: 0;
          transition: opacity var(--transition-fast);
          pointer-events: none;
          white-space: nowrap;
        }

        .bar-column:hover .bar-tooltip {
          opacity: 1;
        }

        .bar-label {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-muted);
        }

        .category-progress-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-top: 0.5rem;
        }

        .cat-info {
          display: flex;
          justify-content: space-between;
          font-size: 0.8125rem;
          margin-bottom: 0.25rem;
        }

        .cat-name {
          font-weight: 600;
          color: var(--text-main);
        }

        .cat-count {
          color: var(--text-muted);
        }

        @media (max-width: 900px) {
          .quick-buttons-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </div>
  );
}
