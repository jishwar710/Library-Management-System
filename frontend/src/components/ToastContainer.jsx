import React from 'react';
import { CheckCircle, AlertTriangle, AlertCircle, Info, X } from 'lucide-react';

export default function ToastContainer({ toasts = [], onRemoveToast }) {
  if (toasts.length === 0) return null;

  const getToastIcon = (type) => {
    switch (type) {
      case 'success': return <CheckCircle size={18} className="text-emerald-500" />;
      case 'warning': return <AlertTriangle size={18} className="text-amber-500" />;
      case 'danger': return <AlertCircle size={18} className="text-rose-500" />;
      default: return <Info size={18} className="text-blue-500" />;
    }
  };

  return (
    <div className="toast-container">
      {toasts.map(toast => (
        <div key={toast.id} className={`toast-card toast-${toast.type || 'info'} fade-in`}>
          <div className="toast-icon">
            {getToastIcon(toast.type)}
          </div>
          <div className="toast-message">
            {toast.message}
          </div>
          <button className="toast-close-btn" onClick={() => onRemoveToast(toast.id)}>
            <X size={14} />
          </button>
        </div>
      ))}

      <style>{`
        .toast-container {
          position: fixed;
          bottom: 1.5rem;
          right: 1.5rem;
          z-index: 2000;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          max-width: 380px;
          width: 100%;
          pointer-events: none;
        }

        .toast-card {
          pointer-events: auto;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.875rem 1.125rem;
          background-color: var(--bg-surface);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-lg);
          border: 1px solid var(--border-color);
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--text-main);
        }

        .toast-card.toast-success { border-left: 4px solid var(--success); }
        .toast-card.toast-warning { border-left: 4px solid var(--warning); }
        .toast-card.toast-danger { border-left: 4px solid var(--danger); }
        .toast-card.toast-info { border-left: 4px solid var(--primary); }

        .toast-message {
          flex: 1;
        }

        .toast-close-btn {
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 0.25rem;
          border-radius: var(--radius-sm);
        }

        .toast-close-btn:hover {
          background-color: var(--bg-hover);
          color: var(--text-main);
        }
      `}</style>
    </div>
  );
}
