import React from 'react';

export default function UnauthorizedPage({ onGoDashboard }) {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6">
      <div className="w-20 h-20 bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 rounded-3xl flex items-center justify-center text-4xl mb-6 shadow-inner">
        🔒
      </div>
      <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">403 - Access Denied</h1>
      <p className="text-gray-600 dark:text-gray-400 max-w-md mb-8">
        You do not have permission to access this page or resource. Please contact your system administrator if you believe this is an error.
      </p>
      {onGoDashboard && (
        <button
          onClick={onGoDashboard}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Return to Dashboard
        </button>
      )}
    </div>
  );
}
