import React from 'react';
interface StatusBadgeProps {
  status: 'requested' | 'accepted' | 'in-progress' | 'collected' | 'completed' | 'cancelled';
}
export function StatusBadge({
  status
}: StatusBadgeProps) {
  const statusConfig = {
    requested: {
      bg: 'bg-blue-100',
      text: 'text-blue-700',
      label: 'Requested'
    },
    accepted: {
      bg: 'bg-yellow-100',
      text: 'text-yellow-700',
      label: 'Accepted'
    },
    'in-progress': {
      bg: 'bg-purple-100',
      text: 'text-purple-700',
      label: 'In Progress'
    },
    collected: {
      bg: 'bg-indigo-100',
      text: 'text-indigo-700',
      label: 'Collected'
    },
    completed: {
      bg: 'bg-green-100',
      text: 'text-green-700',
      label: 'Completed'
    },
    cancelled: {
      bg: 'bg-red-100',
      text: 'text-red-700',
      label: 'Cancelled'
    }
  };
  const config = statusConfig[status];
  return <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${config.bg} ${config.text}`}>
      {config.label}
    </span>;
}