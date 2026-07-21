import React, { useState, useEffect, useRef } from 'react';
import { Search, X, BookOpen, Users, ArrowLeftRight, ArrowRight } from 'lucide-react';

export default function GlobalSearchModal({ 
  isOpen, 
  onClose, 
  books = [], 
  users = [], 
  records = [], 
  onSelectResult 
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  // Handle Cmd/Ctrl + K shortcut
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(true); // toggle
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();

  const matchedBooks = q
    ? books.filter(b => 
        b.title.toLowerCase().includes(q) || 
        b.author.toLowerCase().includes(q) || 
        b.isbn.includes(q) || 
        b.category.toLowerCase().includes(q)
      ).slice(0, 4)
    : [];

  const matchedUsers = q
    ? users.filter(u => 
        u.name.toLowerCase().includes(q) || 
        (u.studentId && u.studentId.toLowerCase().includes(q)) || 
        u.email.toLowerCase().includes(q) ||
        u.department.toLowerCase().includes(q)
      ).slice(0, 3)
    : [];

  const matchedRecords = q
    ? records.filter(r => 
        r.id.toLowerCase().includes(q) ||
        r.bookTitle.toLowerCase().includes(q) ||
        r.userName.toLowerCase().includes(q)
      ).slice(0, 3)
    : [];

  const totalResults = matchedBooks.length + matchedUsers.length + matchedRecords.length;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="global-search-modal mat-card fade-in"
        onClick={e => e.stopPropagation()}
      >
        <div className="search-modal-header">
          <Search size={22} className="text-primary" />
          <input
            ref={inputRef}
            type="text"
            className="search-input-field"
            placeholder="Type to search books, students, ISBNs, borrow logs..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          <button className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="search-modal-body">
          {!q && (
            <div className="search-hint">
              <p>Type keywords to search across the entire university database.</p>
              <div className="quick-tags">
                <span className="tag" onClick={() => setQuery('Algorithms')}>Algorithms</span>
                <span className="tag" onClick={() => setQuery('Marcus')}>Marcus Chen</span>
                <span className="tag" onClick={() => setQuery('Overdue')}>Overdue</span>
                <span className="tag" onClick={() => setQuery('Computer Science')}>Computer Science</span>
              </div>
            </div>
          )}

          {q && totalResults === 0 && (
            <div className="search-empty">
              <p>No matches found for "<strong>{query}</strong>"</p>
            </div>
          )}

          {matchedBooks.length > 0 && (
            <div className="result-section">
              <div className="section-title">
                <BookOpen size={16} /> Books ({matchedBooks.length})
              </div>
              <div className="result-list">
                {matchedBooks.map(b => (
                  <div 
                    key={b.id} 
                    className="result-item"
                    onClick={() => {
                      onSelectResult('books', b);
                      onClose();
                    }}
                  >
                    <div className="result-info">
                      <div className="title">{b.title}</div>
                      <div className="sub">{b.author} • ISBN: {b.isbn} • {b.category}</div>
                    </div>
                    <span className={`badge ${b.availableCopies > 0 ? 'badge-success' : 'badge-danger'}`}>
                      {b.availableCopies} available
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {matchedUsers.length > 0 && (
            <div className="result-section">
              <div className="section-title">
                <Users size={16} /> Members & Students ({matchedUsers.length})
              </div>
              <div className="result-list">
                {matchedUsers.map(u => (
                  <div 
                    key={u.id} 
                    className="result-item"
                    onClick={() => {
                      onSelectResult('users', u);
                      onClose();
                    }}
                  >
                    <div className="result-info">
                      <div className="title">{u.name}</div>
                      <div className="sub">{u.role} • {u.department} • {u.email}</div>
                    </div>
                    <ArrowRight size={16} className="text-muted" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {matchedRecords.length > 0 && (
            <div className="result-section">
              <div className="section-title">
                <ArrowLeftRight size={16} /> Borrow Logs ({matchedRecords.length})
              </div>
              <div className="result-list">
                {matchedRecords.map(r => (
                  <div 
                    key={r.id} 
                    className="result-item"
                    onClick={() => {
                      onSelectResult('borrow', r);
                      onClose();
                    }}
                  >
                    <div className="result-info">
                      <div className="title">{r.bookTitle}</div>
                      <div className="sub">Issued to: {r.userName} • Due: {r.dueDate}</div>
                    </div>
                    <span className={`badge ${r.status === 'Overdue' ? 'badge-danger' : r.status === 'Issued' ? 'badge-warning' : 'badge-success'}`}>
                      {r.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="search-modal-footer">
          <span>Use <strong>ESC</strong> to close or click any result to navigate</span>
        </div>
      </div>

      <style>{`
        .global-search-modal {
          width: 100%;
          max-width: 650px;
          padding: 0;
          overflow: hidden;
        }

        .search-modal-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem 1.25rem;
          border-bottom: 1px solid var(--border-color);
          background-color: var(--bg-surface);
        }

        .search-input-field {
          flex: 1;
          border: none;
          outline: none;
          font-family: inherit;
          font-size: 1.05rem;
          color: var(--text-main);
          background: transparent;
        }

        .close-btn {
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 0.25rem;
          border-radius: var(--radius-sm);
        }

        .close-btn:hover {
          background-color: var(--bg-hover);
          color: var(--text-main);
        }

        .search-modal-body {
          max-height: 420px;
          overflow-y: auto;
          padding: 1rem 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .search-hint {
          text-align: center;
          padding: 1.5rem 0;
          color: var(--text-muted);
        }

        .quick-tags {
          display: flex;
          justify-content: center;
          gap: 0.5rem;
          flex-wrap: wrap;
          margin-top: 1rem;
        }

        .tag {
          font-size: 0.75rem;
          padding: 0.35rem 0.75rem;
          background-color: var(--bg-hover);
          border-radius: var(--radius-full);
          cursor: pointer;
          color: var(--primary);
          transition: background-color var(--transition-fast);
        }

        .tag:hover {
          background-color: var(--primary-light);
        }

        .search-empty {
          text-align: center;
          padding: 2rem 0;
          color: var(--text-muted);
        }

        .result-section {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .section-title {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--text-muted);
          display: flex;
          align-items: center;
          gap: 0.5rem;
          letter-spacing: 0.05em;
        }

        .result-list {
          display: flex;
          flex-direction: column;
          gap: 0.375rem;
        }

        .result-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.75rem 1rem;
          background-color: var(--bg-app);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .result-item:hover {
          background-color: var(--primary-light);
          border-color: var(--primary);
        }

        .result-info .title {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-main);
        }

        .result-info .sub {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .search-modal-footer {
          padding: 0.75rem 1.25rem;
          background-color: var(--bg-app);
          border-top: 1px solid var(--border-color);
          font-size: 0.75rem;
          color: var(--text-muted);
          text-align: center;
        }
      `}</style>
    </div>
  );
}
