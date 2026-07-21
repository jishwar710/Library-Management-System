import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  LayoutGrid, 
  List, 
  BookOpen, 
  Edit3, 
  Trash2, 
  ArrowLeftRight,
  MapPin,
  Loader2,
  AlertCircle
} from 'lucide-react';

import SkeletonLoader from '../components/SkeletonLoader';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';

export default function BooksPage({ 
  books = [], 
  categories = [], 
  loading = false,
  error = null,
  onRetry,
  onAddBook, 
  onEditBook, 
  onDeleteBook, 
  onIssueBook 
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [availabilityFilter, setAvailabilityFilter] = useState('All');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table'

  // Filter books logic
  const filteredBooks = books.filter(book => {
    const title = book.title || '';
    const author = book.author || '';
    const isbn = book.isbn || '';
    const categoryName = book.category_detail?.name || book.category || 'Uncategorized';

    const matchesQuery = 
      title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      isbn.includes(searchQuery);

    const matchesCategory = selectedCategory === 'All' || categoryName === selectedCategory || String(book.category) === String(selectedCategory);

    const availableCopies = book.available_copies ?? book.availableCopies ?? 0;

    const matchesAvailability = 
      availabilityFilter === 'All' ? true :
      availabilityFilter === 'Available' ? availableCopies > 0 :
      availableCopies === 0;

    return matchesQuery && matchesCategory && matchesAvailability;
  });

  return (
    <div className="books-page fade-in">
      {/* Header */}
      <div className="page-header-row">
        <div>
          <h1 className="h1">Books Catalog</h1>
          <p className="text-body">Manage university library inventory, location tags, and issue copies.</p>
        </div>
        <button className="btn btn-primary" onClick={onAddBook} aria-label="Add new book">
          <Plus size={18} /> Add New Book
        </button>
      </div>

      {error && filteredBooks.length === 0 && (
        <ErrorState 
          title="Failed to load books catalog"
          message={error} 
          onRetry={onRetry} 
        />
      )}

      {/* Filter and View Toolbar */}
      <div className="toolbar-card mat-card mb-6">
        <div className="toolbar-row">
          {/* Search */}
          <div className="input-with-icon search-input-wrapper">
            <Search size={18} className="input-icon-left" />
            <input 
              type="text"
              className="input-field"
              placeholder="Search by title, author, or ISBN..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              aria-label="Search books"
            />
          </div>

          <div className="filters-group">
            {/* Category Filter */}
            <div className="select-wrapper">
              <Filter size={16} className="select-icon" />
              <select 
                className="input-field select-field"
                value={selectedCategory}
                onChange={e => setSelectedCategory(e.target.value)}
                aria-label="Filter by category"
              >
                <option value="All">All Categories</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.name}>{cat.name}</option>
                ))}
              </select>
            </div>

            {/* Availability Filter */}
            <select 
              className="input-field select-field"
              value={availabilityFilter}
              onChange={e => setAvailabilityFilter(e.target.value)}
              aria-label="Filter by availability"
            >
              <option value="All">All Availability</option>
              <option value="Available">Available Now</option>
              <option value="Out">Fully Borrowed</option>
            </select>

            {/* View Mode Toggle */}
            <div className="view-toggle-buttons">
              <button 
                className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
                title="Grid View"
                aria-label="Grid view"
              >
                <LayoutGrid size={18} />
              </button>
              <button 
                className={`toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
                onClick={() => setViewMode('table')}
                title="Table View"
                aria-label="Table view"
              >
                <List size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Books Content View */}
      {loading ? (
        <SkeletonLoader type={viewMode === 'grid' ? 'card' : 'table'} count={6} columns={6} />
      ) : filteredBooks.length === 0 ? (
        <EmptyState 
          title="No books found" 
          description="Try resetting your search query or filters."
          actionLabel="Reset Filters"
          onAction={() => {
            setSearchQuery('');
            setSelectedCategory('All');
            setAvailabilityFilter('All');
          }}
        />
      ) : viewMode === 'grid' ? (
        /* GRID VIEW */
        <div className="grid-3 mb-6">
          {filteredBooks.map(book => {
            const availableCopies = book.available_copies ?? book.availableCopies ?? 0;
            const totalCopies = book.total_copies ?? book.totalCopies ?? 1;
            const categoryName = book.category_detail?.name || book.category || 'General';
            const isAvailable = availableCopies > 0;
            const coverImage = book.cover_image || book.cover || "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=400&q=80";

            return (
              <div key={book.id} className="book-card mat-card mat-card-hover">
                <div className="book-cover-container">
                  <img 
                    src={coverImage} 
                    alt={book.title}
                    className="book-cover-img"
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=400&q=80";
                    }}
                  />
                  <span className={`badge cover-badge ${isAvailable ? 'badge-success' : 'badge-danger'}`}>
                    {isAvailable ? `${availableCopies} Left` : 'Out of Stock'}
                  </span>
                </div>

                <div className="book-details">
                  <div className="book-meta">
                    <span className="badge badge-primary">{categoryName}</span>
                  </div>

                  <h3 className="book-title" title={book.title}>{book.title}</h3>
                  <p className="book-author">by {book.author}</p>

                  <div className="book-location">
                    <MapPin size={14} /> <span>{book.location || 'Main Library Stacks'}</span>
                  </div>

                  <div className="book-stats-bar">
                    <div className="stat">
                      <span className="label">ISBN</span>
                      <span className="val">{book.isbn}</span>
                    </div>
                    <div className="stat">
                      <span className="label">Total Copies</span>
                      <span className="val">{totalCopies}</span>
                    </div>
                  </div>

                  <div className="book-actions">
                    <button 
                      className="btn btn-primary btn-sm flex-1"
                      disabled={!isAvailable}
                      onClick={() => onIssueBook(book)}
                    >
                      <ArrowLeftRight size={14} /> Issue Book
                    </button>

                    <button 
                      className="btn btn-outline btn-icon btn-sm"
                      onClick={() => onEditBook(book)}
                      title="Edit book details"
                    >
                      <Edit3 size={14} />
                    </button>

                    <button 
                      className="btn btn-outline btn-icon btn-sm text-danger"
                      onClick={() => onDeleteBook(book.id)}
                      title="Delete book"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* TABLE VIEW */
        <div className="mat-card">
          <div className="table-container">
            <table className="mat-table">
              <thead>
                <tr>
                  <th>Book</th>
                  <th>Author</th>
                  <th>ISBN</th>
                  <th>Category</th>
                  <th>Availability</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBooks.map(book => {
                  const availableCopies = book.available_copies ?? book.availableCopies ?? 0;
                  const totalCopies = book.total_copies ?? book.totalCopies ?? 1;
                  const categoryName = book.category_detail?.name || book.category || 'General';
                  const coverImage = book.cover_image || book.cover || "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=400&q=80";

                  return (
                    <tr key={book.id}>
                      <td>
                        <div className="table-book-cell">
                          <img src={coverImage} alt="" className="table-thumb" onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=400&q=80"; }} />
                          <div>
                            <div className="font-semibold text-main">{book.title}</div>
                            <div className="text-xs text-muted">ID: #{book.id}</div>
                          </div>
                        </div>
                      </td>
                      <td>{book.author}</td>
                      <td className="font-mono text-xs">{book.isbn}</td>
                      <td><span className="badge badge-neutral">{categoryName}</span></td>
                      <td>
                        <span className={`badge ${availableCopies > 0 ? 'badge-success' : 'badge-danger'}`}>
                          {availableCopies} / {totalCopies} Copies
                        </span>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <div className="table-actions-group">
                          <button 
                            className="btn btn-secondary btn-sm"
                            disabled={availableCopies <= 0}
                            onClick={() => onIssueBook(book)}
                          >
                            Issue
                          </button>

                          <button 
                            className="btn btn-outline btn-icon btn-sm"
                            onClick={() => onEditBook(book)}
                          >
                            <Edit3 size={14} />
                          </button>

                          <button 
                            className="btn btn-outline btn-icon btn-sm text-danger"
                            onClick={() => onDeleteBook(book.id)}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <style>{`
        .page-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.5rem;
        }

        .mb-6 { margin-bottom: 1.5rem; }

        .toolbar-card {
          padding: 1rem 1.25rem;
        }

        .toolbar-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .search-input-wrapper {
          flex: 1;
          min-width: 260px;
        }

        .filters-group {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .select-wrapper {
          position: relative;
        }

        .select-icon {
          position: absolute;
          left: 0.85rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
          pointer-events: none;
        }

        .select-field {
          padding-left: 2.25rem;
          min-width: 160px;
        }

        .view-toggle-buttons {
          display: flex;
          background-color: var(--bg-hover);
          padding: 0.2rem;
          border-radius: var(--radius-md);
        }

        .toggle-btn {
          border: none;
          background: transparent;
          padding: 0.4rem 0.6rem;
          border-radius: var(--radius-sm);
          color: var(--text-muted);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-fast);
        }

        .toggle-btn.active {
          background-color: var(--bg-surface);
          color: var(--primary);
          box-shadow: var(--shadow-sm);
        }

        .book-card {
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .book-cover-container {
          position: relative;
          height: 180px;
          overflow: hidden;
          background-color: var(--bg-hover);
        }

        .book-cover-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .cover-badge {
          position: absolute;
          top: 0.75rem;
          right: 0.75rem;
        }

        .book-details {
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .book-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.5rem;
        }

        .book-title {
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--text-main);
          margin-bottom: 0.25rem;
          line-height: 1.3;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .book-author {
          font-size: 0.8125rem;
          color: var(--text-muted);
          margin-bottom: 0.75rem;
        }

        .book-location {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.75rem;
          color: var(--primary);
          font-weight: 500;
          margin-bottom: 0.75rem;
        }

        .book-stats-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background-color: var(--bg-hover);
          padding: 0.5rem 0.75rem;
          border-radius: var(--radius-sm);
          margin-bottom: 1rem;
        }

        .book-stats-bar .stat {
          display: flex;
          flex-direction: column;
        }

        .book-stats-bar .label {
          font-size: 0.6875rem;
          color: var(--text-muted);
        }

        .book-stats-bar .val {
          font-size: 0.8125rem;
          font-weight: 700;
          color: var(--text-main);
        }

        .book-actions {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-top: auto;
        }

        .empty-state {
          text-align: center;
          padding: 4rem 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .table-book-cell {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .table-thumb {
          width: 36px;
          height: 48px;
          object-fit: cover;
          border-radius: var(--radius-xs);
        }

        .table-actions-group {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 0.35rem;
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
