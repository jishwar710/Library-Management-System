import React, { useState } from 'react';
import { Library, Lock, Mail, ArrowRight, ShieldCheck, UserCheck } from 'lucide-react';
import { DEFAULT_USERS } from '../data/mockData';

export default function LoginPage({ onLoginSuccess }) {
  const [role, setRole] = useState('Admin');
  const [email, setEmail] = useState('a.vance@university.edu');
  const [password, setPassword] = useState('••••••••');
  const [rememberMe, setRememberMe] = useState(true);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    // Find matching demo user or create session
    const matchedUser = DEFAULT_USERS.find(u => u.role === role) || DEFAULT_USERS[0];
    onLoginSuccess(matchedUser);
  };

  const handleQuickLogin = (selectedRole) => {
    const user = DEFAULT_USERS.find(u => u.role === selectedRole) || DEFAULT_USERS[0];
    setRole(user.role);
    setEmail(user.email);
    onLoginSuccess(user);
  };

  return (
    <div className="login-container">
      <div className="login-card mat-card fade-in">
        <div className="login-brand">
          <div className="brand-logo-lg">
            <Library size={32} />
          </div>
          <h2>AuraLib Portal</h2>
          <p>University Central Library Management System</p>
        </div>

        {/* Role Selector Tabs */}
        <div className="role-selector">
          {['Admin', 'Librarian', 'Student'].map((r) => (
            <button
              key={r}
              type="button"
              className={`role-btn ${role === r ? 'active' : ''}`}
              onClick={() => {
                setRole(r);
                const preset = DEFAULT_USERS.find(u => u.role === r);
                if (preset) setEmail(preset.email);
              }}
            >
              {r}
            </button>
          ))}
        </div>

        <form onSubmit={handleFormSubmit} className="login-form">
          <div className="input-group">
            <label className="input-label">University Email</label>
            <div className="input-with-icon">
              <Mail size={18} className="input-icon-left" />
              <input
                type="email"
                className="input-field"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="username@university.edu"
              />
            </div>
          </div>

          <div className="input-group">
            <div className="label-row">
              <label className="input-label">Password</label>
              <a href="#forgot" onClick={e => e.preventDefault()} className="forgot-link">Forgot password?</a>
            </div>
            <div className="input-with-icon">
              <Lock size={18} className="input-icon-left" />
              <input
                type="password"
                className="input-field"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
              />
            </div>
          </div>

          <div className="form-options">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span>Keep me signed in</span>
            </label>
          </div>

          <button type="submit" className="btn btn-primary btn-lg w-full">
            Sign In to {role} Portal <ArrowRight size={18} />
          </button>
        </form>

        <div className="login-divider">
          <span>OR QUICK DEMO LOGIN</span>
        </div>

        <div className="quick-login-grid">
          <button 
            type="button" 
            className="btn btn-outline btn-sm"
            onClick={() => handleQuickLogin('Admin')}
          >
            <ShieldCheck size={14} className="text-primary" /> Admin Preset
          </button>

          <button 
            type="button" 
            className="btn btn-outline btn-sm"
            onClick={() => handleQuickLogin('Librarian')}
          >
            <UserCheck size={14} className="text-secondary" /> Librarian Preset
          </button>

          <button 
            type="button" 
            className="btn btn-outline btn-sm"
            onClick={() => handleQuickLogin('Student')}
          >
            <UserCheck size={14} className="text-emerald-600" /> Student Preset
          </button>
        </div>
      </div>

      <style>{`
        .login-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #F8FAFC 0%, #E2E8F0 100%);
          padding: 1.5rem;
        }

        .login-card {
          width: 100%;
          max-width: 440px;
          padding: 2.5rem 2rem;
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-xl);
          background-color: var(--bg-surface);
        }

        .login-brand {
          text-align: center;
          margin-bottom: 2rem;
        }

        .brand-logo-lg {
          width: 60px;
          height: 60px;
          border-radius: var(--radius-lg);
          background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1rem auto;
          box-shadow: 0 8px 16px rgba(25, 118, 210, 0.25);
        }

        .login-brand h2 {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--text-main);
        }

        .login-brand p {
          font-size: 0.84rem;
          color: var(--text-muted);
          margin-top: 0.25rem;
        }

        .role-selector {
          display: flex;
          background-color: var(--bg-hover);
          padding: 0.25rem;
          border-radius: var(--radius-md);
          margin-bottom: 1.5rem;
        }

        .role-btn {
          flex: 1;
          padding: 0.5rem;
          border: none;
          background: transparent;
          font-family: inherit;
          font-size: 0.8125rem;
          font-weight: 600;
          color: var(--text-muted);
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .role-btn.active {
          background-color: var(--bg-surface);
          color: var(--primary);
          box-shadow: var(--shadow-sm);
        }

        .login-form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .label-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .forgot-link {
          font-size: 0.75rem;
          color: var(--primary);
          text-decoration: none;
          font-weight: 500;
        }

        .forgot-link:hover {
          text-decoration: underline;
        }

        .form-options {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .checkbox-label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.8125rem;
          color: var(--text-muted);
          cursor: pointer;
        }

        .w-full {
          width: 100%;
        }

        .login-divider {
          display: flex;
          align-items: center;
          text-align: center;
          margin: 1.75rem 0 1.25rem 0;
          color: var(--text-light);
          font-size: 0.6875rem;
          font-weight: 700;
          letter-spacing: 0.05em;
        }

        .login-divider::before, .login-divider::after {
          content: '';
          flex: 1;
          border-bottom: 1px solid var(--border-color);
        }

        .login-divider span {
          padding: 0 0.75rem;
        }

        .quick-login-grid {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
      `}</style>
    </div>
  );
}
