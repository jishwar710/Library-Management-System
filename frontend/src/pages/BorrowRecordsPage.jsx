import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  ArrowLeftRight, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Printer, 
  RotateCcw,
  Calendar
} from 'lucide-react';

export default function BorrowRecordsPage({ 
  records = [], 
  onIssueNew, 
  onReturnRecord, 
  onRenewRecord, 
  onPrintReceipt 
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredRecords = records.filter(r => {
    const q = searchQuery.toLowerCase();
    const matchesQuery = 
      r.id.toLowerCase().includes(q) ||
      r.bookTitle.toLowerCase().includes(q) ||
      r.userName.toLowerCase().includes(q) ||
      r.userEmail.toLowerCase().includes(q);

    const matchesStatus = statusFilter === 'All' || r.status === statusFilter;

    return matchesQuery && matchesStatus;
  });

  const totalOverdueFines = records.reduce((sum, r) => sum + (r.fineAmount || 0), 0);

  return (
    <div className="borrow-records-page fade-in">
      {/* Header */}
      <div className="page-header-row">
        <div>
          <h1 className="h1">Borrow & Circulation Records</h1>
          <p className="text-body">Track issued books, return timelines, overdue notices, and fine balances.</p>
        </div>
        <button className="btn btn-primary" onClick={onIssueNew}>
          <Plus size={18} /> Issue New Book
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid-3 mb-6">
        <div className="mat-card summary-card">
          <div className="sum-icon text-amber-500"><Clock size={24} /></div>
          <div>
            <div className="text-xs text-muted font-semibold">ACTIVE BORROWS</div>
            <div className="text-2xl font-bold">{records.filter(r => r.status === 'Issued').length}</div>
          </div>
        </div>

        <div className="mat-card summary-card">
          <div className="sum-icon text-rose-500"><AlertCircle size={24} /></div>
          <div>
            <div className="text-xs text-muted font-semibold">OVERDUE BOOKS</div>
            <div className="text-2xl font-bold text-rose-600">{records.filter(r => r.status === 'Overdue').length}</div>
          </div>
        </div>

        <div className="mat-card summary-card">
          <div className="sum-icon text-emerald-500"><CheckCircle2 size={24} /></div>
          <div>
            <div className="text-xs text-muted font-semibold">ACCUMULATED FINES</div>
            <div className="text-2xl font-bold text-emerald-600">${totalOverdueFines.toFixed(2)}</div>
          </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="toolbar-card mat-card mb-6">
        <div className="toolbar-row">
          <div className="input-with-icon search-input-wrapper">
            <Search size={18} className="input-icon-left" />
            <input 
              type="text"
              className="input-field"
              placeholder="Search by student name, book title, record ID..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="status-pills">
            {['All', 'Issued', 'Overdue', 'Returned'].map(st => (
              <button 
                key={st}
                className={`pill-btn ${statusFilter === st ? 'active' : ''}`}
                onClick={() => setStatusFilter(st)}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="mat-card">
        <div className="table-container">
          <table className="mat-table">
            <thead>
              <tr>
                <th>Record ID</th>
                <th>Book Title</th>
                <th>Borrower / Student</th>
                <th>Issued On</th>
                <th>Due Date</th>
                <th>Status & Fine</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '3rem' }}>
                    <p className="text-muted">No circulation records match your criteria.</p>
                  </td>
                </tr>
              ) : (
                filteredRecords.map(rec => (
                  <tr key={rec.id}>
                    <td className="font-mono font-semibold">{rec.id}</td>
                    <td>
                      <div className="font-semibold text-main">{rec.bookTitle}</div>
                      <div className="text-xs text-muted">ISBN: {rec.bookIsbn}</div>
                    </td>
                    <td>
                      <div className="font-medium">{rec.userName}</div>
                      <div className="text-xs text-muted">{rec.userEmail}</div>
                    </td>
                    <td>{rec.issueDate}</td>
                    <td>
                      <div className={rec.status === 'Overdue' ? 'text-rose-600 font-semibold' : ''}>
                        {rec.dueDate}
                      </div>
                    </td>
                    <td>
                      <div className="flex flex-col">
                        <span className={`badge ${rec.status === 'Overdue' ? 'badge-danger' : rec.status === 'Issued' ? 'badge-warning' : 'badge-success'}`}>
                          {rec.status}
                        </span>
                        {rec.fineAmount > 0 && (
                          <span className="text-xs text-rose-600 font-bold mt-1">
                            Fine: ${rec.fineAmount.toFixed(2)}
                          </span>
                        )}
                      </div>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <div className="table-actions-group">
                        {rec.status !== 'Returned' && (
                          <>
                            <button 
                              className="btn btn-secondary btn-sm"
                              onClick={() => onReturnRecord(rec)}
                              title="Process book return"
                            >
                              <RotateCcw size={14} /> Return
                            </button>
                            <button 
                              className="btn btn-outline btn-sm"
                              onClick={() => onRenewRecord(rec)}
                              title="Extend due date by 7 days"
                            >
                              <Calendar size={14} /> Renew
                            </button>
                          </>
                        )}
                        <button 
                          className="btn btn-outline btn-icon btn-sm"
                          onClick={() => onPrintReceipt(rec)}
                          title="Print receipt / receipt slip"
                        >
                          <Printer size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        .summary-card {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          padding: 1.25rem;
        }

        .sum-icon {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-md);
          background-color: var(--bg-hover);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .status-pills {
          display: flex;
          background-color: var(--bg-app);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 2px;
        }

        .pill-btn {
          padding: 0.4rem 0.85rem;
          border: none;
          background: transparent;
          font-family: inherit;
          font-size: 0.8125rem;
          font-weight: 600;
          color: var(--text-muted);
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .pill-btn.active {
          background-color: var(--bg-surface);
          color: var(--primary);
          box-shadow: var(--shadow-sm);
        }

        .font-mono {
          font-family: monospace;
        }
      `}</style>
    </div>
  );
}
