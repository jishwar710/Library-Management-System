import React from 'react';

export default function LoadingSpinner({ size = 'medium', message = 'Loading...' }) {
  const sizeClasses = {
    small: 'w-4 h-4 border-2',
    medium: 'w-8 h-8 border-3',
    large: 'w-12 h-12 border-4',
  };

  return (
    <div 
      className="flex flex-col items-center justify-center p-6 space-y-3"
      role="status" 
      aria-live="polite"
    >
      <div 
        className={`animate-spin rounded-full border-blue-600 border-t-transparent ${sizeClasses[size] || sizeClasses.medium}`}
      />
      {message && <span className="text-sm font-medium text-gray-600">{message}</span>}
      <span className="sr-only">{message}</span>
    </div>
  );
}
