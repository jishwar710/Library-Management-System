import React, { useState } from 'react';
import { 
  Settings, 
  Save, 
  Moon, 
  Sun, 
  RotateCcw, 
  Download, 
  Bell, 
  BookOpen, 
  DollarSign, 
  Sliders 
} from 'lucide-react';

export default function SettingsPage({ 
  settings, 
  onSaveSettings, 
  onResetData, 
  theme, 
  setTheme, 
  onShowToast 
}) {
  const [formData, setFormData] = useState({ ...settings });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveSettings(formData);
    onShowToast('System settings saved successfully!', 'success');
  };

  const handleExportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(localStorage));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `auralib_backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    onShowToast('Library data exported as JSON!', 'info');
  };

  return (
    <div className="settings-page fade-in">
      {/* Header */}
      <div className="page-header-row">
        <div>
          <h1 className="h1">Library Configuration & Settings</h1>
          <p className="text-body">Control borrowing limits, fine calculation rates, notification policies, and system themes.</p>
        </div>
        <button type="button" onClick={handleSubmit} className="btn btn-primary">
          <Save size={18} /> Save Settings
        </button>
      </div>

      <form onSubmit={handleSubmit} className="settings-grid grid-2 mb-6">
        {/* Circulation & Policy Settings */}
        <div className="mat-card">
          <div className="card-header border-b">
            <div className="flex items-center gap-2">
              <Sliders size={20} className="text-primary" />
              <h3>Circulation Policies</h3>
            </div>
          </div>

          <div className="settings-form-body">
            <div className="input-group mb-4">
              <label className="input-label">University Library Name</label>
              <input 
                type="text"
                name="libraryName"
                className="input-field"
                value={formData.libraryName || ''}
                onChange={handleChange}
              />
            </div>

            <div className="input-group mb-4">
              <label className="input-label">Max Borrow Duration (Days)</label>
              <input 
                type="number"
                name="maxBorrowDays"
                className="input-field"
                value={formData.maxBorrowDays || 14}
                onChange={handleChange}
              />
            </div>

            <div className="input-group mb-4">
              <label className="input-label">Max Books per Student Limit</label>
              <input 
                type="number"
                name="maxBooksPerStudent"
                className="input-field"
                value={formData.maxBooksPerStudent || 5}
                onChange={handleChange}
              />
            </div>

            <div className="input-group mb-4">
              <label className="input-label">Overdue Fine Rate ($ per day)</label>
              <input 
                type="number"
                step="0.25"
                name="dailyFineRate"
                className="input-field"
                value={formData.dailyFineRate || 1.00}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {/* System & Notification Settings */}
        <div className="mat-card">
          <div className="card-header border-b">
            <div className="flex items-center gap-2">
              <Bell size={20} className="text-primary" />
              <h3>Notifications & Preferences</h3>
            </div>
          </div>

          <div className="settings-form-body">
            <div className="toggle-row mb-4">
              <div>
                <div className="font-semibold text-sm">Automated Overdue Email Alerts</div>
                <div className="text-xs text-muted">Notify students 2 days prior to due date</div>
              </div>
              <label className="switch">
                <input 
                  type="checkbox"
                  name="emailNotifications"
                  checked={formData.emailNotifications}
                  onChange={handleChange}
                />
                <span className="slider round"></span>
              </label>
            </div>

            <div className="toggle-row mb-4">
              <div>
                <div className="font-semibold text-sm">Overdue Fine Reminders</div>
                <div className="text-xs text-muted">Send daily fine reminders for past-due books</div>
              </div>
              <label className="switch">
                <input 
                  type="checkbox"
                  name="overdueReminders"
                  checked={formData.overdueReminders}
                  onChange={handleChange}
                />
                <span className="slider round"></span>
              </label>
            </div>

            <div className="divider my-4"></div>

            {/* Theme switcher */}
            <div className="theme-switcher-box">
              <div className="font-semibold text-sm mb-2">Appearance & Theme</div>
              <div className="theme-options">
                <button 
                  type="button"
                  className={`theme-btn ${theme === 'light' ? 'active' : ''}`}
                  onClick={() => setTheme('light')}
                >
                  <Sun size={18} /> Light Mode
                </button>
                <button 
                  type="button"
                  className={`theme-btn ${theme === 'dark' ? 'active' : ''}`}
                  onClick={() => setTheme('dark')}
                >
                  <Moon size={18} /> Dark Mode
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>

      {/* Data Management Section */}
      <div className="mat-card">
        <div className="card-header border-b">
          <h3>Data Management & System Maintenance</h3>
        </div>

        <div className="data-management-row">
          <div>
            <div className="font-semibold text-main">Export Backup JSON</div>
            <div className="text-xs text-muted">Download a complete snapshot of all books, students, and borrow logs.</div>
          </div>
          <button type="button" className="btn btn-outline" onClick={handleExportData}>
            <Download size={16} /> Backup JSON
          </button>
        </div>

        <div className="data-management-row danger-zone">
          <div>
            <div className="font-semibold text-danger">Reset to Default Demo Data</div>
            <div className="text-xs text-muted">Restore initial sample catalog books, categories, and users.</div>
          </div>
          <button type="button" className="btn btn-danger" onClick={onResetData}>
            <RotateCcw size={16} /> Reset Demo Data
          </button>
        </div>
      </div>

      <style>{`
        .settings-form-body {
          padding-top: 0.5rem;
        }

        .toggle-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.75rem 0;
        }

        .switch {
          position: relative;
          display: inline-block;
          width: 44px;
          height: 24px;
        }

        .switch input { opacity: 0; width: 0; height: 0; }

        .slider {
          position: absolute;
          cursor: pointer;
          inset: 0;
          background-color: var(--border-color);
          transition: .3s;
          border-radius: 24px;
        }

        .slider:before {
          position: absolute;
          content: "";
          height: 18px;
          width: 18px;
          left: 3px;
          bottom: 3px;
          background-color: white;
          transition: .3s;
          border-radius: 50%;
        }

        input:checked + .slider {
          background-color: var(--primary);
        }

        input:checked + .slider:before {
          transform: translateX(20px);
        }

        .divider {
          height: 1px;
          background-color: var(--border-color);
        }

        .theme-options {
          display: flex;
          gap: 0.75rem;
        }

        .theme-btn {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.75rem;
          background-color: var(--bg-app);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          font-family: inherit;
          font-size: 0.84rem;
          font-weight: 600;
          color: var(--text-main);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .theme-btn.active {
          background-color: var(--primary-light);
          border-color: var(--primary);
          color: var(--primary);
        }

        .data-management-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.25rem 0;
          border-bottom: 1px solid var(--border-color);
        }

        .data-management-row:last-child {
          border-bottom: none;
        }

        .danger-zone {
          padding-top: 1.25rem;
        }
      `}</style>
    </div>
  );
}
