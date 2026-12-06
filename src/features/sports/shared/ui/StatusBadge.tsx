import React from 'react';

export type BadgeTone = 'amber' | 'emerald' | 'slate' | 'rose' | 'indigo';

const TONES: Record<BadgeTone, string> = {
  amber: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  emerald: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  slate: 'bg-slate-800 text-slate-300 border-slate-700',
  rose: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  indigo: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
};

export const StatusBadge: React.FC<{ tone: BadgeTone; label: string }> = ({ tone, label }) => (
  <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${TONES[tone]}`}>
    {label}
  </span>
);

export const ActivoBadge: React.FC<{ activo: boolean }> = ({ activo }) => (
  <StatusBadge tone={activo ? 'emerald' : 'rose'} label={activo ? 'Activo' : 'Inactivo'} />
);
