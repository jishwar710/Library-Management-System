import React from 'react';
import { BookOpen, ArrowLeft, LayoutDashboard, Layers, ArrowLeftRight, Users } from 'lucide-react';

export default function NotFoundPage({ onNavigate }) {
  return (
    <div className="not-found-page fade-in">
      <div className="not-found-card mat-card text-center">
        <div className="graphic-404">
          <div className="icon-circle">
            <BookOpen size={48} className="text-primary" />
          </div>
          <span className="code-text">404</span>
        </div>

        <h1 className="h1 mb-2">Page Not Found</h1>
        <p className="text-body max-w-md mx-auto mb-6">
          The requested library resource or page path could not be found. It may have been relocated or deleted from the catalog.
        </p>

        <button className="btn btn-primary btn-lg mb-8" onClick={() => onNavigate('dashboard')}>
          <ArrowLeft size={18} /> Back to Dashboard
        </button>

        <div className="quick-links-section">
          <div className="text-xs text-muted font-semibold uppercase tracking-wider mb-3">
            Quick Navigation Links
          </div>
          <div className="quick-links-grid">
            <button className="link-tile" onClick={() => onNavigate('dashboard')}>
              <LayoutDashboard size={18} /> Dashboard
            </button>
            <button className="link-tile" onClick={() => onNavigate('books')}>
              <BookOpen size={18} /> Books Catalog
            </button>
            <button className="link-tile" onClick={() => onNavigate('categories')}>
              <Layers size={18} /> Categories
            </button>
            <button className="link-tile" onClick={() => onNavigate('borrow')}>
              <ArrowLeftRight size={18} /> Borrow Records
            </button>
            <button className="link-tile" onClick={() => onNavigate('users')}>
              <Users size={18} /> Directory
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .not-found-page {
          min-height: 80vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem 1rem;
        }

        .not-found-card {
          width: 100%;
          max-width: 580px;
          padding: 3rem 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .graphic-404 {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
        }

        .icon-circle {
          width: 96px;
          height: 96px;
          border-radius: 50%;
          background-color: var(--primary-light);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 30px rgba(25, 118, 210, 0.2);
        }

        .code-text {
          font-size: 5rem;
          font-weight: 900;
          color: var(--border-color);
          position: absolute;
          z-index: 0;
          opacity: 0.4;
          letter-spacing: -0.05em;
          user-select: none;
        }

        .max-w-md { max-width: 440px; }
        .mx-auto { margin-left: auto; margin-right: auto; }
        .mb-2 { margin-bottom: 0.5rem; }
        .mb-6 { margin-bottom: 1.5rem; }
        .mb-8 { margin-bottom: 2rem; }
        .mb-3 { margin-bottom: 0.75rem; }

        .quick-links-section {
          width: 100%;
          border-top: 1px solid var(--border-color);
          padding-top: 1.5rem;
        }

        .quick-links-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.5rem;
        }

        .link-tile {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.625rem;
          background-color: var(--bg-app);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          font-family: inherit;
          font-size: 0.8125rem;
          font-weight: 600;
          color: var(--text-main);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .link-tile:hover {
          background-color: var(--primary-light);
          border-color: var(--primary);
          color: var(--primary);
        }

        @media (max-width: 640px) {
          .quick-links-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
