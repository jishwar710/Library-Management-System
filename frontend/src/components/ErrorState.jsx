import React from 'react';

export default function ErrorState({ 
  title = 'Failed to load data', 
  message = 'An unexpected network or server error occurred while retrieving this information.', 
  onRetry 
}) {
  return (
    <div className="flex flex-col items-center justify-center p-10 text-center bg-red-50/50 dark:bg-red-900/10 border border-red-200 dark:border-red-800/40 rounded-2xl my-6">
      <div className="w-14 h-14 bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 rounded-full flex items-center justify-center mb-4 text-2xl">
        ⚠️
      </div>
      <h3 className="text-lg font-bold text-red-900 dark:text-red-200 mb-1">{title}</h3>
      <p className="text-sm text-red-700 dark:text-red-300 max-w-md mb-6">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold rounded-xl transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
        >
          Try Again
        </button>
      )}
    </div>
  );
}
