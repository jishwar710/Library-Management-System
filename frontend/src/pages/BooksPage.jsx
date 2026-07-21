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
  Star,
  MapPin,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export default function BooksPage({ 
  books = [], 
  categories = [], 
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
    const matchesQuery = 
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.isbn.includes(searchQuery);

    const matchesCategory = selectedCategory === 'All' || book.category === selectedCategory;

    const matchesAvailability = 
      availabilityFilter === 'All' ? true :
      availabilityFilter === 'Available' ? book.availableCopies > 0 :
      book.availableCopies === 0;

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
        <button className="btn btn-primary" onClick={onAddBook}>
          <Plus size={18} /> Add New Book
        </button>
      </div>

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
              >
                <LayoutGrid size={18} />
              </button>
              <button 
                className={`toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
                onClick={() => setViewMode('table')}
                title="Table View"
              >
                <List size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Books Content View */}
      {filteredBooks.length === 0 ? (
        <div className="mat-card empty-state">
          <BookOpen size={48} className="text-muted mb-2" />
          <h3>No books found</h3>
          <p className="text-body text-xs">Try resetting your search query or filters.</p>
        </div>
      ) : viewMode === 'grid' ? (
        /* GRID VIEW */
        <div className="grid-3 mb-6">
          {filteredBooks.map(book => {
            const isAvailable = book.availableCopies > 0;
            return (
              <div key={book.id} className="book-card mat-card mat-card-hover">
                <div className="book-cover-container">
                  <img 
                    src={book.cover} 
                    alt={book.title}
                    className="book-cover-img"
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=400&q=80";
                    }}
                  />
                  <span className={`badge cover-badge ${isAvailable ? 'badge-success' : 'badge-danger'}`}>
                    {isAvailable ? `${book.availableCopies} Left` : 'Out of Stock'}
                  </span>
                </div>

                <div className="book-details">
                  <div className="book-meta">
                    <span className="badge badge-primary">{book.category}</span>
                    {book.rating && (
                      <span className="book-rating">
                        <Star size={14} className="fill-amber" /> {book.rating}
                      </span>
                    )}
                  </div>

                  <h3 className="book-title" title={book.title}>{book.title}</h3>
                  <p className="book-author">by {book.author}</p>

                  <div className="book-location">
                    <MapPin size={14} /> <span>{book.location || 'Main Stacks'}</span>
                  </div>

                  <div className="book-stats-bar">
                    <div className="stat">
                      <span className="label">ISBN</span>
                      <span className="val">{book.isbn}</span>
                    </div>
                    <div className="stat">
                      <span className="label">Total Copies</span>
                      <span className="val">{book.totalCopies}</span>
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
                  <th>Location</th>
                  <th>Availability</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredBooks.map(book => (
                  <tr key={book.id}>
                    <td>
                      <div className="table-book-cell">
                        <img src={book.cover} alt="" className="table-thumb" />
                        <div>
                          <div className="font-semibold text-main">{book.title}</div>
                          <div className="text-xs text-muted">ID: {book.id}</div>
                        </div>
                      </div>
                    </td>
                    <td>{book.author}</td>
                    <td className="font-mono text-xs">{book.isbn}</td>
                    <td><span className="badge badge-neutral">{book.category}</span></td>
                    <td>{book.location}</td>
                    <td>
                      <span className={`badge ${book.availableCopies > 0 ? 'badge-success' : 'badge-danger'}`}>
                        {book.availableCopies} / {book.totalCopies} Copies
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <div className="table-actions-group">
                        <button 
                          className="btn btn-secondary btn-sm"
                          disabled={book.availableCopies === 0}
                          onClick={() => onIssueBook(book)}
                        >
                          Issue
                        </button>
                        <button 
                          className="btn btn-outline btn-sm"
                          onClick={() => onEditBook(book)}
                        >
                          Edit
                        </button>
                        <button 
                          className="btn btn-outline btn-sm text-danger"
                          onClick={() => onDeleteBook(book.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <style>{`
        .toolbar-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .search-input-wrapper {
          flex: 1;
          min-width: 280px;
        }

        .filters-group {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .select-wrapper {
          position: relative;
          display: flex;
          align-items: center;
        }

        .select-icon {
          position: absolute;
          left: 0.75rem;
          color: var(--text-muted);
          pointer-events: none;
        }

        .select-field {
          padding-left: 2.25rem;
          cursor: pointer;
        }

        .view-toggle-buttons {
          display: flex;
          background-color: var(--bg-app);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 2px;
        }

        .toggle-btn {
          padding: 0.4rem 0.6rem;
          background: none;
          border: none;
          color: var(--text-muted);
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .toggle-btn.active {
          background-color: var(--bg-surface);
          color: var(--primary);
          box-shadow: var(--shadow-sm);
        }

        .empty-state {
          text-align: center;
          padding: 3rem 1.5rem;
        }

        .book-card {
          display: flex;
          flex-direction: column;
          padding: 0;
          overflow: hidden;
        }

        .book-cover-container {
          height: 180px;
          background-color: var(--bg-hover);
          position: relative;
          overflow: hidden;
        }

        .book-cover-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .book-card:hover .book-cover-img {
          transform: scale(1.05);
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

        .book-rating {
          font-size: 0.75rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 2px;
          color: var(--text-main);
        }

        .fill-amber {
          fill: #F59E0B;
          color: #F59E0B;
        }

        .book-title {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-main);
          line-height: 1.3;
          margin-bottom: 0.25rem;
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
          color: var(--text-muted);
          margin-bottom: 1rem;
        }

        .book-stats-bar {
          display: flex;
          justify-content: space-between;
          background-color: var(--bg-app);
          padding: 0.5rem 0.75rem;
          border-radius: var(--radius-md);
          margin-bottom: 1rem;
          border: 1px solid var(--border-color);
        }

        .book-stats-bar .stat {
          display: flex;
          flex-direction: column;
        }

        .book-stats-bar .label {
          font-size: 0.65rem;
          color: var(--text-light);
          text-transform: uppercase;
        }

        .book-stats-bar .val {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-main);
        }

        .book-actions {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-top: auto;
        }

        .flex-1 { flex: 1; }

        .table-book-cell {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .table-thumb {
          width: 36px;
          height: 48px;
          object-fit: cover;
          border-radius: var(--radius-sm);
        }

        .table-actions-group {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 0.5rem;
        }
      `}</style>
    </div>
  );
}
