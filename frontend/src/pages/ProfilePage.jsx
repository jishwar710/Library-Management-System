import React, { useState } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  ShieldCheck, 
  Lock, 
  Save, 
  BookOpen, 
  Clock, 
  CheckCircle2, 
  Camera,
  History
} from 'lucide-react';

export default function ProfilePage({ user, onUpdateUser, onShowToast }) {
  const [activeTab, setActiveTab] = useState('personal');

  const [formData, setFormData] = useState({
    name: user?.name || 'Dr. Alexander Vance',
    email: user?.email || 'a.vance@university.edu',
    phone: user?.phone || '+1 (555) 019-2831',
    department: user?.department || 'Library Administration',
    bio: 'Chief Library Systems Administrator managing circulation policy, digital archives, and catalog integration.'
  });

  const [passwords, setPasswords] = useState({
    current: '',
    newPass: '',
    confirm: ''
  });

  const handleSaveProfile = (e) => {
    e.preventDefault();
    onUpdateUser({ ...user, ...formData });
    onShowToast('Profile information updated successfully!', 'success');
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (passwords.newPass !== passwords.confirm) {
      onShowToast('New passwords do not match!', 'danger');
      return;
    }
    onShowToast('Password updated securely!', 'success');
    setPasswords({ current: '', newPass: '', confirm: '' });
  };

  return (
    <div className="profile-page fade-in">
      {/* Profile Header Banner */}
      <div className="profile-banner-card mat-card mb-6">
        <div className="cover-bg"></div>
        <div className="profile-header-content">
          <div className="profile-avatar-box">
            <img src={user?.avatar} alt={user?.name} className="profile-avatar-img" />
            <button className="avatar-edit-btn" title="Change Avatar">
              <Camera size={14} />
            </button>
          </div>

          <div className="profile-info">
            <div className="name-role-row">
              <h2>{user?.name}</h2>
              <span className="badge badge-primary">{user?.role}</span>
            </div>
            <p className="text-body text-xs">{user?.department} • University Library System</p>
            <div className="contact-pills">
              <span><Mail size={12} /> {user?.email}</span>
              <span><Phone size={12} /> {user?.phone}</span>
            </div>
          </div>

          <div className="profile-stats-row">
            <div className="p-stat">
              <div className="p-stat-icon"><BookOpen size={18} /></div>
              <div>
                <div className="text-lg font-bold">148</div>
                <div className="text-xs text-muted">Books Read</div>
              </div>
            </div>

            <div className="p-stat">
              <div className="p-stat-icon warning"><Clock size={18} /></div>
              <div>
                <div className="text-lg font-bold">{user?.borrowedCount || 0}</div>
                <div className="text-xs text-muted">Active Borrows</div>
              </div>
            </div>

            <div className="p-stat">
              <div className="p-stat-icon success"><CheckCircle2 size={18} /></div>
              <div>
                <div className="text-lg font-bold">99.2%</div>
                <div className="text-xs text-muted">On-Time Return</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="profile-tabs-card mat-card">
        <div className="tabs-header">
          <button 
            className={`tab-btn ${activeTab === 'personal' ? 'active' : ''}`}
            onClick={() => setActiveTab('personal')}
          >
            <User size={16} /> Personal Info
          </button>
          <button 
            className={`tab-btn ${activeTab === 'security' ? 'active' : ''}`}
            onClick={() => setActiveTab('security')}
          >
            <Lock size={16} /> Security & Password
          </button>
          <button 
            className={`tab-btn ${activeTab === 'activity' ? 'active' : ''}`}
            onClick={() => setActiveTab('activity')}
          >
            <History size={16} /> System Activity Log
          </button>
        </div>

        <div className="tab-content">
          {activeTab === 'personal' && (
            <form onSubmit={handleSaveProfile} className="personal-form">
              <div className="grid-2">
                <div className="input-group">
                  <label className="input-label">Full Name</label>
                  <input 
                    type="text" 
                    className="input-field" 
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="input-group">
                  <label className="input-label">Email Address</label>
                  <input 
                    type="email" 
                    className="input-field" 
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div className="input-group">
                  <label className="input-label">Phone Number</label>
                  <input 
                    type="text" 
                    className="input-field" 
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>

                <div className="input-group">
                  <label className="input-label">Department / Unit</label>
                  <input 
                    type="text" 
                    className="input-field" 
                    value={formData.department}
                    onChange={e => setFormData({ ...formData, department: e.target.value })}
                  />
                </div>
              </div>

              <div className="input-group mt-4">
                <label className="input-label">Biography / Description</label>
                <textarea 
                  className="input-field" 
                  rows="4" 
                  value={formData.bio}
                  onChange={e => setFormData({ ...formData, bio: e.target.value })}
                />
              </div>

              <div className="flex-end mt-4">
                <button type="submit" className="btn btn-primary">
                  <Save size={16} /> Save Profile Changes
                </button>
              </div>
            </form>
          )}

          {activeTab === 'security' && (
            <form onSubmit={handleChangePassword} className="security-form">
              <div className="input-group max-w-md mb-4">
                <label className="input-label">Current Password</label>
                <input 
                  type="password" 
                  className="input-field" 
                  required
                  placeholder="••••••••"
                  value={passwords.current}
                  onChange={e => setPasswords({ ...passwords, current: e.target.value })}
                />
              </div>

              <div className="input-group max-w-md mb-4">
                <label className="input-label">New Password</label>
                <input 
                  type="password" 
                  className="input-field" 
                  required
                  placeholder="••••••••"
                  value={passwords.newPass}
                  onChange={e => setPasswords({ ...passwords, newPass: e.target.value })}
                />
              </div>

              <div className="input-group max-w-md mb-4">
                <label className="input-label">Confirm New Password</label>
                <input 
                  type="password" 
                  className="input-field" 
                  required
                  placeholder="••••••••"
                  value={passwords.confirm}
                  onChange={e => setPasswords({ ...passwords, confirm: e.target.value })}
                />
              </div>

              <div className="mt-6">
                <button type="submit" className="btn btn-primary">
                  <ShieldCheck size={16} /> Update Password
                </button>
              </div>
            </form>
          )}

          {activeTab === 'activity' && (
            <div className="activity-log-list">
              <div className="activity-item">
                <div className="activity-dot"></div>
                <div>
                  <div className="font-semibold text-sm">Issued Book 'Clean Code' to Marcus Chen</div>
                  <div className="text-xs text-muted">Today at 10:42 AM • IP: 192.168.1.45</div>
                </div>
              </div>

              <div className="activity-item">
                <div className="activity-dot"></div>
                <div>
                  <div className="font-semibold text-sm">Updated System Fine Rules in Settings</div>
                  <div className="text-xs text-muted">Yesterday at 3:15 PM</div>
                </div>
              </div>

              <div className="activity-item">
                <div className="activity-dot"></div>
                <div>
                  <div className="font-semibold text-sm">Registered New Student Sophia Rodriguez</div>
                  <div className="text-xs text-muted">July 18, 2026</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .profile-banner-card {
          padding: 0;
          overflow: hidden;
        }

        .cover-bg {
          height: 120px;
          background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
        }

        .profile-header-content {
          padding: 0 2rem 1.5rem 2rem;
          display: flex;
          align-items: flex-end;
          gap: 1.5rem;
          margin-top: -40px;
          flex-wrap: wrap;
        }

        .profile-avatar-box {
          position: relative;
        }

        .profile-avatar-img {
          width: 96px;
          height: 96px;
          border-radius: 50%;
          object-fit: cover;
          border: 4px solid var(--bg-surface);
          box-shadow: var(--shadow-md);
        }

        .avatar-edit-btn {
          position: absolute;
          bottom: 4px;
          right: 4px;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background-color: var(--primary);
          color: white;
          border: 2px solid var(--bg-surface);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .profile-info {
          flex: 1;
        }

        .name-role-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .contact-pills {
          display: flex;
          gap: 1rem;
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-top: 0.35rem;
        }

        .contact-pills span {
          display: flex;
          align-items: center;
          gap: 0.35rem;
        }

        .profile-stats-row {
          display: flex;
          gap: 1.25rem;
        }

        .p-stat {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background-color: var(--bg-app);
          padding: 0.625rem 1rem;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
        }

        .p-stat-icon {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-md);
          background-color: var(--primary-light);
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .p-stat-icon.warning { background-color: var(--warning-light); color: var(--warning-text); }
        .p-stat-icon.success { background-color: var(--success-light); color: var(--success-text); }

        .tabs-header {
          display: flex;
          border-bottom: 1px solid var(--border-color);
          padding: 0 1.5rem;
        }

        .tab-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 1rem 1.25rem;
          background: none;
          border: none;
          border-bottom: 2px solid transparent;
          font-family: inherit;
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-muted);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .tab-btn:hover {
          color: var(--primary);
        }

        .tab-btn.active {
          color: var(--primary);
          border-bottom-color: var(--primary);
        }

        .tab-content {
          padding: 1.5rem;
        }

        .mt-4 { margin-top: 1rem; }
        .mt-6 { margin-top: 1.5rem; }
        .max-w-md { max-width: 400px; }
        .flex-end { display: flex; justify-content: flex-end; }

        .activity-log-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .activity-item {
          display: flex;
          gap: 1rem;
          align-items: flex-start;
        }

        .activity-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background-color: var(--primary);
          margin-top: 4px;
        }
      `}</style>
    </div>
  );
}
