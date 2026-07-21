import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function StatCard({ 
  title, 
  value, 
  icon: Icon, 
  trend, 
  trendLabel, 
  color = 'primary',
  progress
}) {
  const isPositive = trend > 0;

  return (
    <div className="stat-card mat-card mat-card-hover">
      <div className="stat-card-header">
        <div>
          <span className="stat-title">{title}</span>
          <div className="stat-value-container">
            <h2 className="stat-value">{value}</h2>
          </div>
        </div>
        <div className={`stat-icon-badge color-${color}`}>
          <Icon size={24} />
        </div>
      </div>

      {(trend !== undefined || progress !== undefined) && (
        <div className="stat-card-footer">
          {trend !== undefined && (
            <div className={`trend-badge ${isPositive ? 'positive' : 'negative'}`}>
              {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
              <span>{Math.abs(trend)}%</span>
            </div>
          )}
          {trendLabel && <span className="trend-label">{trendLabel}</span>}

          {progress !== undefined && (
            <div className="progress-bar-container">
              <div 
                className={`progress-bar-fill color-${color}`} 
                style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
              />
            </div>
          )}
        </div>
      )}

      <style>{`
        .stat-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 1rem;
          position: relative;
          overflow: hidden;
        }

        .stat-card-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
        }

        .stat-title {
          font-size: 0.8125rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }

        .stat-value {
          font-size: 2rem;
          font-weight: 800;
          color: var(--text-main);
          margin-top: 0.25rem;
          line-height: 1;
          letter-spacing: -0.02em;
        }

        .stat-icon-badge {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .stat-icon-badge.color-primary { background-color: var(--primary-light); color: var(--primary); }
        .stat-icon-badge.color-success { background-color: var(--success-light); color: var(--success-text); }
        .stat-icon-badge.color-warning { background-color: var(--warning-light); color: var(--warning-text); }
        .stat-icon-badge.color-info { background-color: var(--info-light); color: var(--secondary); }

        .stat-card-footer {
          display: flex;
          align-items: center;
          gap: 0.625rem;
          padding-top: 0.5rem;
          border-top: 1px solid var(--border-color);
        }

        .trend-badge {
          display: inline-flex;
          align-items: center;
          gap: 2px;
          font-size: 0.75rem;
          font-weight: 700;
          padding: 0.15rem 0.4rem;
          border-radius: var(--radius-full);
        }

        .trend-badge.positive { background-color: var(--success-light); color: var(--success-text); }
        .trend-badge.negative { background-color: var(--danger-light); color: var(--danger-text); }

        .trend-label {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .progress-bar-container {
          flex: 1;
          height: 6px;
          background-color: var(--bg-hover);
          border-radius: var(--radius-full);
          overflow: hidden;
        }

        .progress-bar-fill {
          height: 100%;
          border-radius: var(--radius-full);
          transition: width 0.6s ease-out;
        }

        .progress-bar-fill.color-primary { background-color: var(--primary); }
        .progress-bar-fill.color-success { background-color: var(--success); }
        .progress-bar-fill.color-warning { background-color: var(--warning); }
        .progress-bar-fill.color-info { background-color: var(--secondary); }
      `}</style>
    </div>
  );
}
