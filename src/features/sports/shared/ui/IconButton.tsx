import React from 'react';

interface IconButtonProps {
  title: string;
  icon: React.ElementType;
  onClick: () => void;
  tone?: 'default' | 'danger';
  disabled?: boolean;
}

export const IconButton: React.FC<IconButtonProps> = ({ title, icon: Icon, onClick, tone = 'default', disabled }) => (
  <button
    type="button"
    onClick={onClick}
    title={title}
    aria-label={title}
    disabled={disabled}
    className={`p-1.5 rounded-lg border border-slate-800 bg-slate-950/60 text-slate-400 transition-colors disabled:opacity-40 disabled:pointer-events-none ${
      tone === 'danger'
        ? 'hover:text-rose-400 hover:border-rose-500/40 hover:bg-rose-500/10'
        : 'hover:text-cyan-300 hover:border-cyan-500/40 hover:bg-cyan-500/10'
    }`}
  >
    <Icon className="h-3.5 w-3.5" />
  </button>
);
