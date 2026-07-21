import React from 'react';
import UnauthorizedPage from '../pages/UnauthorizedPage';

export default function ProtectedRoute({ currentUser, allowedRoles, children, onGoDashboard, onRedirectLogin }) {
  if (!currentUser) {
    if (onRedirectLogin) onRedirectLogin();
    return null;
  }

  if (allowedRoles && allowedRoles.length > 0 && !allowedRoles.includes(currentUser.role)) {
    return <UnauthorizedPage onGoDashboard={onGoDashboard} />;
  }

  return children;
}
