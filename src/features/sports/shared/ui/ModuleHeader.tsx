import React from 'react';
import { Plus, Search } from 'lucide-react';

interface ModuleHeaderProps {
  icon: React.ElementType;
  title: string;
  subtitle: string;
  count: number;
  countSingular: string;
  countPlural: string;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
  searchPlaceholder?: string;
  actionLabel?: string;
  onAction?: () => void;
  extra?: React.ReactNode;
}

export const ModuleHeader: React.FC<ModuleHeaderProps> = ({
  icon: Icon,
  title,
  subtitle,
  count,
  countSingular,
  countPlural,
  searchQuery,
  onSearchChange,
  searchPlaceholder = 'Buscar...',
  actionLabel,
  onAction,
  extra,
}) => (
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-slate-900/75 backdrop-blur-md p-5 rounded-2xl border border-slate-800/80 shadow-xl">
    <div className="flex items-center gap-3.5">
      <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <div className="flex items-center gap-2.5">
          <h1 className="text-lg font-bold text-white tracking-tight">{title}</h1>
          <span className="rounded-full bg-slate-800 border border-slate-700 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-300">
            {count} {count === 1 ? countSingular : countPlural}
          </span>
        </div>
        <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>
      </div>
    </div>

    <div className="flex items-center gap-3 flex-wrap">
      {extra}
      {onSearchChange && (
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            value={searchQuery ?? ''}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            className="w-full rounded-xl border border-slate-700/80 bg-slate-950/70 py-2 pl-9 pr-3 text-xs text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>
      )}
      {onAction && actionLabel && (
        <button
          type="button"
          onClick={onAction}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-xs font-bold text-slate-950 shadow-lg shadow-cyan-500/20 hover:from-cyan-400 hover:to-blue-500 transition-all shrink-0"
        >
          <Plus className="h-4 w-4" />
          <span>{actionLabel}</span>
        </button>
      )}
    </div>
  </div>
);
