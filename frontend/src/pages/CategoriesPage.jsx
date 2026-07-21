import React from 'react';
import { 
  Plus, 
  Layers, 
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
  ArrowRight
} from 'lucide-react';

export default function CategoriesPage({ 
  categories = [], 
  books = [], 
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
        <button className="btn btn-primary" onClick={onAddCategory}>
          <Plus size={18} /> Add New Category
        </button>
      </div>

      <div className="grid-3 mb-6">
        {categories.map(cat => {
          const IconComponent = getIcon(cat.code);
          const totalInCat = books.filter(b => b.category === cat.name).reduce((sum, b) => sum + (b.totalCopies || 0), 0);
          const availableInCat = books.filter(b => b.category === cat.name).reduce((sum, b) => sum + (b.availableCopies || 0), 0);

          return (
            <div key={cat.id} className="category-card mat-card mat-card-hover">
              <div className="cat-card-header">
                <div className="cat-icon-badge" style={{ backgroundColor: `${cat.color}15`, color: cat.color }}>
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
                <span className="badge badge-neutral mb-1">{cat.code}</span>
                <h3 className="cat-name">{cat.name}</h3>
                <p className="text-xs text-muted mb-4">{cat.description || `Collection of academic references in ${cat.name}.`}</p>

                <div className="cat-stats-row">
                  <div className="stat-item">
                    <span className="stat-label">Total Titles</span>
                    <span className="stat-val">{books.filter(b => b.category === cat.name).length}</span>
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
      `}</style>
    </div>
  );
}
