import React from 'react';
import { 
  Plus, 
  BookOpen, 
  Code, 
  Cpu, 
  Calculator, 
  Atom, 
  TrendingUp, 
  Stethoscope, 
  Scale, 
  Edit3, 
  Trash2,
  ArrowRight,
  Loader2,
  AlertCircle
} from 'lucide-react';

import SkeletonLoader from '../components/SkeletonLoader';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';

export default function CategoriesPage({ 
  categories = [], 
  books = [], 
  loading = false,
  error = null,
  onRetry,
  onAddCategory, 
  onEditCategory, 
  onDeleteCategory, 
  onSelectCategory 
}) {
  const getIcon = (code) => {
    switch (code) {
      case 'CS': return Code;
      case 'ENG': return Cpu;
      case 'MATH': return Calculator;
      case 'PHYS': return Atom;
      case 'BUS': return TrendingUp;
      case 'MED': return Stethoscope;
      case 'LAW': return Scale;
      default: return BookOpen;
    }
  };

  return (
    <div className="categories-page fade-in">
      <div className="page-header-row">
        <div>
          <h1 className="h1">Academic Categories</h1>
          <p className="text-body">Organize books by university departments and academic fields.</p>
        </div>
        <button className="btn btn-primary" onClick={onAddCategory} aria-label="Add new category">
          <Plus size={18} /> Add New Category
        </button>
      </div>

      {error && categories.length === 0 && (
        <ErrorState 
          title="Failed to load categories"
          message={error}
          onRetry={onRetry}
        />
      )}

      {loading ? (
        <SkeletonLoader type="card" count={6} />
      ) : categories.length === 0 ? (
        <EmptyState 
          title="No categories created"
          description="Add academic categories to organize your library inventory."
          actionLabel="Create Category"
          onAction={onAddCategory}
        />
      ) : (
        <div className="grid-3 mb-6">
          {categories.map(cat => {
            const IconComponent = getIcon(cat.code);
            const categoryBooks = books.filter(b => {
              const catName = b.category_detail?.name || b.category;
              return catName === cat.name || String(b.category) === String(cat.id);
            });

            const totalInCat = categoryBooks.reduce((sum, b) => sum + (b.total_copies ?? b.totalCopies ?? 1), 0);
            const availableInCat = categoryBooks.reduce((sum, b) => sum + (b.available_copies ?? b.availableCopies ?? 0), 0);

            const badgeColor = cat.color || '#1976D2';

            return (
              <div key={cat.id} className="category-card mat-card mat-card-hover">
                <div className="cat-card-header">
                  <div className="cat-icon-badge" style={{ backgroundColor: `${badgeColor}15`, color: badgeColor }}>
                    <IconComponent size={24} />
                  </div>
                  <div className="cat-header-actions">
                    <button className="btn-icon btn-outline btn-sm" onClick={() => onEditCategory(cat)}>
                      <Edit3 size={14} />
                    </button>
                    <button className="btn-icon btn-outline btn-sm text-danger" onClick={() => onDeleteCategory(cat.id)}>
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <div className="cat-card-body">
                  {cat.code && <span className="badge badge-neutral mb-1">{cat.code}</span>}
                  <h3 className="cat-name">{cat.name}</h3>
                  <p className="text-xs text-muted mb-4">{cat.description || `Collection of academic references in ${cat.name}.`}</p>

                  <div className="cat-stats-row">
                    <div className="stat-item">
                      <span className="stat-label">Total Titles</span>
                      <span className="stat-val">{categoryBooks.length}</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label">Total Copies</span>
                      <span className="stat-val">{totalInCat}</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label">Available</span>
                      <span className="stat-val text-emerald-600">{availableInCat}</span>
                    </div>
                  </div>
                </div>

                <div className="cat-card-footer">
                  <button className="browse-cat-btn" onClick={() => onSelectCategory(cat.name)}>
                    <span>Browse {cat.name} Books</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <style>{`
        .category-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 1.5rem;
          gap: 1rem;
        }

        .cat-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .cat-icon-badge {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .cat-header-actions {
          display: flex;
          gap: 0.35rem;
        }

        .cat-name {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-main);
          margin-top: 0.25rem;
        }

        .cat-stats-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.5rem;
          background-color: var(--bg-app);
          padding: 0.75rem;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
        }

        .stat-item {
          display: flex;
          flex-direction: column;
        }

        .stat-label {
          font-size: 0.65rem;
          color: var(--text-light);
          text-transform: uppercase;
        }

        .stat-val {
          font-size: 0.875rem;
          font-weight: 700;
          color: var(--text-main);
        }

        .cat-card-footer {
          padding-top: 0.75rem;
          border-top: 1px solid var(--border-color);
        }

        .browse-cat-btn {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          background: none;
          border: none;
          color: var(--primary);
          font-family: inherit;
          font-size: 0.84rem;
          font-weight: 600;
          cursor: pointer;
          transition: gap var(--transition-fast);
        }

        .browse-cat-btn:hover {
          text-decoration: underline;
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
