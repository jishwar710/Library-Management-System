import React, { useState } from 'react';
import { 
  UserPlus, 
  Search, 
  Users, 
  ShieldCheck, 
  GraduationCap, 
  Mail, 
  Phone, 
  Edit3, 
  Trash2,
  BookOpen
} from 'lucide-react';

export default function UsersPage({ 
  users = [], 
  onAddUser, 
  onEditUser, 
  onDeleteUser, 
  onViewHistory 
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');

  const filteredUsers = users.filter(u => {
    const q = searchQuery.toLowerCase();
    const matchesQuery = 
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      (u.studentId && u.studentId.toLowerCase().includes(q)) ||
      u.department.toLowerCase().includes(q);

    const matchesRole = roleFilter === 'All' || u.role === roleFilter;

    return matchesQuery && matchesRole;
  });

  return (
    <div className="users-page fade-in">
      {/* Header */}
      <div className="page-header-row">
        <div>
          <h1 className="h1">Users & Members Directory</h1>
          <p className="text-body">Manage university students, faculty members, and library circulation staff.</p>
        </div>
        <button className="btn btn-primary" onClick={onAddUser}>
          <UserPlus size={18} /> Register New Member
        </button>
      </div>

      {/* Toolbar */}
      <div className="toolbar-card mat-card mb-6">
        <div className="toolbar-row">
          <div className="input-with-icon search-input-wrapper">
            <Search size={18} className="input-icon-left" />
            <input 
              type="text"
              className="input-field"
              placeholder="Search by name, student ID, email, department..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="role-pills">
            {['All', 'Student', 'Faculty', 'Librarian', 'Admin'].map(r => (
              <button 
                key={r}
                className={`pill-btn ${roleFilter === r ? 'active' : ''}`}
                onClick={() => setRoleFilter(r)}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* User Cards Grid */}
      <div className="grid-3 mb-6">
        {filteredUsers.map(user => (
          <div key={user.id} className="user-card mat-card mat-card-hover">
            <div className="user-card-top">
              <div className="user-avatar-container">
                <img src={user.avatar} alt={user.name} className="user-avatar-lg" />
                <span className={`status-dot ${user.status === 'Active' ? 'active' : 'overdue'}`} />
              </div>

              <div className="user-actions">
                <button className="btn-icon btn-outline btn-sm" onClick={() => onEditUser(user)} title="Edit Member">
                  <Edit3 size={14} />
                </button>
                <button className="btn-icon btn-outline btn-sm text-danger" onClick={() => onDeleteUser(user.id)} title="Delete Member">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>

            <div className="user-info-body">
              <div className="user-role-line">
                <span className={`badge ${user.role === 'Admin' ? 'badge-primary' : user.role === 'Librarian' ? 'badge-info' : 'badge-neutral'}`}>
                  {user.role === 'Admin' && <ShieldCheck size={12} />}
                  {user.role === 'Student' && <GraduationCap size={12} />}
                  {user.role}
                </span>
                {user.studentId && (
                  <span className="font-mono text-xs text-muted">{user.studentId}</span>
                )}
              </div>

              <h3 className="user-card-name">{user.name}</h3>
              <p className="user-dept">{user.department}</p>

              <div className="contact-details">
                <div className="contact-line">
                  <Mail size={14} /> <span>{user.email}</span>
                </div>
                <div className="contact-line">
                  <Phone size={14} /> <span>{user.phone}</span>
                </div>
              </div>

              <div className="borrow-allowance-bar">
                <div className="allowance-label">
                  <span>Borrowed Books</span>
                  <span className="font-bold">{user.borrowedCount} / {user.maxLimit || 5}</span>
                </div>
                <div className="progress-bar-container">
                  <div 
                    className="progress-bar-fill color-primary" 
                    style={{ width: `${Math.min(100, ((user.borrowedCount || 0) / (user.maxLimit || 5)) * 100)}%` }} 
                  />
                </div>
              </div>
            </div>

            <div className="user-card-footer">
              <button className="btn btn-outline btn-sm w-full" onClick={() => onViewHistory(user)}>
                <BookOpen size={14} /> Borrowing History
              </button>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .role-pills {
          display: flex;
          background-color: var(--bg-app);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 2px;
        }

        .user-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 1.5rem;
          gap: 1rem;
        }

        .user-card-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
        }

        .user-avatar-container {
          position: relative;
        }

        .user-avatar-lg {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid var(--primary-light);
        }

        .user-avatar-container .status-dot {
          position: absolute;
          bottom: 2px;
          right: 2px;
          width: 12px;
          height: 12px;
          border: 2px solid var(--bg-surface);
        }

        .user-actions {
          display: flex;
          gap: 0.35rem;
        }

        .user-role-line {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.5rem;
        }

        .user-card-name {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-main);
        }

        .user-dept {
          font-size: 0.8125rem;
          color: var(--text-muted);
          margin-bottom: 0.875rem;
        }

        .contact-details {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          margin-bottom: 1rem;
        }

        .contact-line {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.78rem;
          color: var(--text-muted);
        }

        .borrow-allowance-bar {
          background-color: var(--bg-app);
          padding: 0.625rem 0.875rem;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
        }

        .allowance-label {
          display: flex;
          justify-content: space-between;
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-bottom: 0.35rem;
        }

        .user-card-footer {
          padding-top: 0.75rem;
          border-top: 1px solid var(--border-color);
        }
      `}</style>
    </div>
  );
}
