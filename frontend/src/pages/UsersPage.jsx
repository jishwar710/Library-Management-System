import React, { useState } from 'react';
import { 
  UserPlus, 
  Search, 
  ShieldCheck, 
  GraduationCap, 
  Mail, 
  Phone, 
  Edit3, 
  Trash2,
  BookOpen,
  Loader2,
  AlertCircle,
  UserCheck,
  Users
} from 'lucide-react';

import SkeletonLoader from '../components/SkeletonLoader';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';

export default function UsersPage({ 
  users = [], 
  loading = false,
  error = null,
  onRetry,
  onAddUser, 
  onEditUser, 
  onDeleteUser, 
  onViewHistory 
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');

  const filteredUsers = users.filter(u => {
    const q = searchQuery.toLowerCase();
    const name = u.full_name || u.name || '';
    const email = u.email || '';
    const phone = u.phone || '';
    const role = u.role || 'Student';

    const matchesQuery = 
      name.toLowerCase().includes(q) ||
      email.toLowerCase().includes(q) ||
      phone.toLowerCase().includes(q);

    const matchesRole = roleFilter === 'All' || role === roleFilter;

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
        <button className="btn btn-primary" onClick={onAddUser} aria-label="Register new member">
          <UserPlus size={18} /> Register New Member
        </button>
      </div>

      {error && filteredUsers.length === 0 && (
        <ErrorState 
          title="Failed to load user directory"
          message={error}
          onRetry={onRetry}
        />
      )}

      {/* Toolbar */}
      <div className="toolbar-card mat-card mb-6">
        <div className="toolbar-row">
          <div className="input-with-icon search-input-wrapper">
            <Search size={18} className="input-icon-left" />
            <input 
              type="text"
              className="input-field"
              placeholder="Search by name, email, or phone number..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              aria-label="Search users"
            />
          </div>

          <div className="role-pills">
            {['All', 'Student', 'Librarian', 'Admin'].map(r => (
              <button 
                key={r}
                className={`pill-btn ${roleFilter === r ? 'active' : ''}`}
                onClick={() => setRoleFilter(r)}
                aria-label={`Filter by role ${r}`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Users View */}
      {loading ? (
        <div className="mat-card overflow-hidden p-6">
          <table className="w-full">
            <SkeletonLoader type="table" count={5} columns={6} />
          </table>
        </div>
      ) : filteredUsers.length === 0 ? (
        <EmptyState 
          title="No members found"
          description="No student or staff directory accounts match your query."
          actionLabel="Register Member"
          onAction={onAddUser}
        />
      ) : (
        <div className="grid-3 mb-6">
          {filteredUsers.map(user => {
            const userName = user.full_name || user.name || 'User';
            const userEmail = user.email || 'N/A';
            const userPhone = user.phone || 'N/A';
            const userRole = user.role || 'Student';
            const avatarUrl = user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(userName)}&background=1976D2&color=fff`;
            const isActive = user.is_active !== false;

            return (
              <div key={user.id} className="user-card mat-card mat-card-hover">
                <div className="user-card-top">
                  <div className="user-avatar-container">
                    <img src={avatarUrl} alt={userName} className="user-avatar-lg" />
                    <span className={`status-dot ${isActive ? 'active' : 'overdue'}`} />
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
                    <span className={`badge ${userRole === 'Admin' ? 'badge-primary' : userRole === 'Librarian' ? 'badge-info' : 'badge-neutral'}`}>
                      {userRole === 'Admin' && <ShieldCheck size={12} />}
                      {userRole === 'Librarian' && <UserCheck size={12} />}
                      {userRole === 'Student' && <GraduationCap size={12} />}
                      {userRole}
                    </span>
                    <span className="font-mono text-xs text-muted">ID #{user.id}</span>
                  </div>

                  <h3 className="user-card-name">{userName}</h3>
                  <p className="user-dept">{userRole} Member</p>

                  <div className="contact-details">
                    <div className="contact-line">
                      <Mail size={14} /> <span>{userEmail}</span>
                    </div>
                    <div className="contact-line">
                      <Phone size={14} /> <span>{userPhone}</span>
                    </div>
                  </div>
                </div>

                <div className="user-card-footer">
                  <button className="btn btn-outline btn-sm w-full" onClick={() => onViewHistory(user)}>
                    <BookOpen size={14} /> View Member Profile
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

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

        .user-card-footer {
          padding-top: 0.75rem;
          border-top: 1px solid var(--border-color);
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
