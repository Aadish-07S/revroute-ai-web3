import React from 'react';

export default function StatusBadge({ status }) {
  const styles = {
    // Verification & General Status
    VERIFIED: 'bg-emerald-50 text-emerald-800 border-emerald-200/90',
    PENDING: 'bg-amber-50 text-amber-800 border-amber-200/90',
    REJECTED: 'bg-rose-50 text-rose-800 border-rose-200/90',

    // Alert Status Lifecycle
    DETECTED: 'bg-rose-50 text-rose-800 border-rose-200/90 font-mono',
    'UNDER REVIEW': 'bg-amber-50 text-amber-800 border-amber-200/90',
    'ACTION INITIATED': 'bg-blue-50 text-[#4169E1] border-blue-200/90',
    RESOLVED: 'bg-emerald-50 text-emerald-800 border-emerald-200/90',
    DISMISSED: 'bg-slate-100 text-slate-700 border-slate-300/80',

    // Case Status
    OPEN: 'bg-rose-50 text-rose-800 border-rose-200/90 font-mono',
    IN_PROGRESS: 'bg-amber-50 text-amber-800 border-amber-200/90',
    CLOSED: 'bg-slate-100 text-slate-700 border-slate-300/80',

    // Shipment Status
    Delivered: 'bg-emerald-50 text-emerald-800 border-emerald-200/90',
    'In Transit': 'bg-blue-50 text-[#4169E1] border-blue-200/90',
    Scheduled: 'bg-slate-100 text-slate-700 border-slate-200/90',
    Cancelled: 'bg-rose-50 text-rose-800 border-rose-200/90'
  };

  const badgeClass = styles[status] || 'bg-slate-100 text-slate-700 border-slate-200';

  return (
    <span className={`inline-flex items-center px-2 sm:px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold border whitespace-nowrap ${badgeClass}`}>
      {status}
    </span>
  );
}

