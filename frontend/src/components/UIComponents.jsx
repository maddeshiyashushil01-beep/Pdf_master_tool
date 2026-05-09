import React, { useState } from 'react';
import { FiAlertCircle } from 'react-icons/fi';
import toast from 'react-hot-toast';

export const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
  </div>
);

export const ErrorMessage = ({ message, onDismiss }) => (
  <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 flex items-start gap-3">
    <FiAlertCircle className="text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" size={20} />
    <div className="flex-1">
      <p className="text-red-800 dark:text-red-300">{message}</p>
    </div>
    {onDismiss && (
      <button onClick={onDismiss} className="text-red-600 hover:text-red-700">
        ✕
      </button>
    )}
  </div>
);

export const SuccessMessage = ({ message }) => {
  toast.success(message, {
    duration: 4000,
    position: 'top-right',
  });
  return null;
};

export const SkeletonLoader = ({ count = 3, height = 'h-20' }) => (
  <div className="space-y-4">
    {Array(count).fill(0).map((_, i) => (
      <div key={i} className={`${height} bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse`} />
    ))}
  </div>
);

export const EmptyState = ({ icon: Icon, title, description, action }) => (
  <div className="flex flex-col items-center justify-center py-12">
    <div className="text-6xl text-gray-300 dark:text-gray-600 mb-4">
      {Icon && <Icon />}
    </div>
    <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
      {title}
    </h3>
    <p className="text-gray-500 dark:text-gray-400 text-center max-w-md mb-6">
      {description}
    </p>
    {action && action}
  </div>
);
