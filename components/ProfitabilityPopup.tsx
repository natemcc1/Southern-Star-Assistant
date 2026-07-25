'use client';

import { useEffect } from 'react';

type ProfitabilityPopupProps = {
  isOpen: boolean;
  onClose: () => void;
  onReview: () => void;
};

export function ProfitabilityPopup({ isOpen, onClose, onReview }: ProfitabilityPopupProps) {
  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    if (isOpen) {
      window.addEventListener('keydown', handleEscape);
      return () => window.removeEventListener('keydown', handleEscape);
    }

    return undefined;
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8">
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-xl rounded-3xl border border-slate-700/70 bg-slate-900 p-8 shadow-2xl shadow-slate-950/40">
        <h2 className="text-2xl font-semibold text-slate-100">Possible low profitability</h2>
        <p className="mt-4 text-slate-300">
          This job may not be profitable enough based on the time, materials, and costs recorded for it in Xero.
        </p>
        <ul className="mt-4 space-y-3 text-slate-300">
          <li className="flex items-start gap-3">
            <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-rose-500" />
            <span>Hours worked may be higher than the invoice value.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span>Material or overhead costs may be reducing the margin.</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-cyan-400" />
            <span>Pricing should be reviewed before taking on similar work.</span>
          </li>
        </ul>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            className="rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-slate-700"
            onClick={onClose}
          >
            Dismiss
          </button>
          <button
            type="button"
            className="rounded-2xl bg-rose-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-rose-400"
            onClick={onReview}
          >
            Review in Xero
          </button>
        </div>
      </div>
    </div>
  );
}
