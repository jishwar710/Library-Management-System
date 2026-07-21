import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Printer, 
  RotateCcw,
  Calendar,
  Loader2
} from 'lucide-react';

import SkeletonLoader from '../components/SkeletonLoader';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';

export default function BorrowRecordsPage({ 
  records = [], 
  loading = false,
  error = null,
  onRetry,
  onIssueNew, 
  onReturnRecord, 
  onRenewRecord, 
  onPrintReceipt 
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredRecords = records.filter(r => {
    const q = searchQuery.toLowerCase();

    const recordId = String(r.id || '');
    const bookTitle = r.book_detail?.title || r.bookTitle || '';
    const studentName = r.student_detail?.full_name || r.userName || '';
    const studentEmail = r.student_detail?.email || r.userEmail || '';
    const status = r.status === 'Borrowed' ? 'Borrowed' : r.status;

    const matchesQuery = 
      recordId.toLowerCase().includes(q) ||
      bookTitle.toLowerCase().includes(q) ||
      studentName.toLowerCase().includes(q) ||
      studentEmail.toLowerCase().includes(q);

    const matchesStatus = statusFilter === 'All' ? true :
      statusFilter === 'Borrowed' ? (status === 'Borrowed' || status === 'Issued') :
      status === statusFilter;

    return matchesQuery && matchesStatus;
  });

  const totalOverdueFines = records.reduce((sum, r) => {
    const fineVal = parseFloat(r.fine || r.fineAmount || 0);
    return sum + (isNaN(fineVal) ? 0 : fineVal);
  }, 0);

  const activeCount = records.filter(r => r.status === 'Borrowed' || r.status === 'Issued').length;
  const overdueCount = records.filter(r => r.status === 'Overdue').length;

  return (
    <div className="borrow-records-page fade-in">
      {/* Header */}
      <div className="page-header-row">
        <div>
          <h1 className="h1">Borrow & Circulation Records</h1>
          <p className="text-body">Track issued books, return timelines, overdue notices, and fine balances.</p>
        </div>
        <button className="btn btn-primary" onClick={onIssueNew} aria-label="Issue new book">
          <Plus size={18} /> Issue New Book
        </button>
      </div>

      {error && filteredRecords.length === 0 && (
        <ErrorState 
          title="Failed to load borrow records"
          message={error}
          onRetry={onRetry}
        />
      )}

      {/* Summary Cards */}
      <div className="grid-3 mb-6">
        <div className="mat-card summary-card">
          <div className="sum-icon text-amber-500"><Clock size={24} /></div>
          <div>
            <div className="text-xs text-muted font-semibold">ACTIVE BORROWS</div>
            <div className="text-2xl font-bold">{activeCount}</div>
          </div>
        </div>

        <div className="mat-card summary-card">
          <div className="sum-icon text-rose-500"><AlertCircle size={24} /></div>
          <div>
            <div className="text-xs text-muted font-semibold">OVERDUE BOOKS</div>
            <div className="text-2xl font-bold text-rose-600">{overdueCount}</div>
          </div>
        </div>

        <div className="mat-card summary-card">
          <div className="sum-icon text-emerald-500"><CheckCircle2 size={24} /></div>
          <div>
            <div className="text-xs text-muted font-semibold">TOTAL FINES ASSESSED</div>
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
              placeholder="Search by student name, email, book title, or record ID..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              aria-label="Search borrow records"
            />
          </div>

          <div className="filters-group">
            <select 
              className="input-field select-field"
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              aria-label="Filter by status"
            >
              <option value="All">All Statuses</option>
              <option value="Borrowed">Active (Borrowed)</option>
              <option value="Returned">Returned</option>
              <option value="Overdue">Overdue</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table Container */}
      <div className="mat-card overflow-hidden">
        {loading ? (
          <table className="w-full">
            <SkeletonLoader type="table" count={5} columns={7} />
          </table>
        ) : filteredRecords.length === 0 ? (
          <EmptyState 
            title="No circulation records found"
            description="No active or historical borrow transactions match your search filters."
            actionLabel="Issue New Book"
            onAction={onIssueNew}
          />
        ) : (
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
                  filteredRecords.map(rec => {
                    const recId = `#REC-${rec.id}`;
                    const bookTitle = rec.book_detail?.title || rec.bookTitle || 'Book Title';
                    const bookIsbn = rec.book_detail?.isbn || rec.bookIsbn || 'N/A';
                    const studentName = rec.student_detail?.full_name || rec.userName || 'Student';
                    const studentEmail = rec.student_detail?.email || rec.userEmail || '';
                    const issueDate = rec.borrow_date || rec.issueDate;
                    const dueDate = rec.due_date || rec.dueDate;
                    const status = rec.status;
                    const fineVal = parseFloat(rec.fine || rec.fineAmount || 0);

                    return (
                      <tr key={rec.id}>
                        <td className="font-mono font-semibold">{recId}</td>
                        <td>
                          <div className="font-semibold text-main">{bookTitle}</div>
                          <div className="text-xs text-muted">ISBN: {bookIsbn}</div>
                        </td>
                        <td>
                          <div className="font-medium">{studentName}</div>
                          <div className="text-xs text-muted">{studentEmail}</div>
                        </td>
                        <td>{issueDate}</td>
                        <td>
                          <div className={status === 'Overdue' ? 'text-rose-600 font-semibold' : ''}>
                            {dueDate}
                          </div>
                        </td>
                        <td>
                          <div className="flex flex-col">
                            <span className={`badge ${status === 'Overdue' ? 'badge-danger' : (status === 'Borrowed' || status === 'Issued') ? 'badge-warning' : 'badge-success'}`}>
                              {status}
                            </span>
                            {fineVal > 0 && (
                              <span className="text-xs text-rose-600 font-bold mt-1">
                                Fine: ${fineVal.toFixed(2)}
                              </span>
                            )}
                          </div>
                        </td>
                        <td style={{ textAlign: 'right' }}>
                          <div className="table-actions-group">
                            {status !== 'Returned' && (
                              <>
                                <button 
                                  className="btn btn-secondary btn-sm"
                                  onClick={() => onReturnRecord(rec)}
                                  title="Process book return"
                                >
                                  <RotateCcw size={14} /> Return
                                </button>
                                {onRenewRecord && (
                                  <button 
                                    className="btn btn-outline btn-sm"
                                    onClick={() => onRenewRecord(rec)}
                                    title="Extend due date"
                                  >
                                    <Calendar size={14} /> Renew
                                  </button>
                                )}
                              </>
                            )}
                            <button 
                              className="btn btn-outline btn-icon btn-sm"
                              onClick={() => onPrintReceipt(rec)}
                              title="Print receipt slip"
                            >
                              <Printer size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}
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
