import React from 'react';

export const inputClass = (hasError = false): string =>
  `w-full rounded-xl border bg-slate-950/70 px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none ${
    hasError ? 'border-rose-500/70 focus:border-rose-400' : 'border-slate-700/80 focus:border-cyan-400'
  }`;

interface FieldProps {
  label: string;
  error?: string;
  children: React.ReactNode;
}

export const Field: React.FC<FieldProps> = ({ label, error, children }) => (
  <div>
    <label className="block text-xs font-semibold text-slate-300 mb-1.5">{label}</label>
    {children}
    {error && <p className="mt-1 text-xs text-rose-400">{error}</p>}
  </div>
);
