import React from 'react';
import { X } from 'lucide-react';
import { ErrorBanner } from './ErrorBanner';

interface FormModalProps {
  title: string;
  submitLabel: string;
  loading: boolean;
  error?: string | null;
  size?: 'md' | 'lg';
  onClose: () => void;
  onSubmit: () => void | Promise<void>;
  children: React.ReactNode;
}

export const FormModal: React.FC<FormModalProps> = ({
  title,
  submitLabel,
  loading,
  error,
  size = 'md',
  onClose,
  onSubmit,
  children,
}) => {
  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    void onSubmit();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
      <div
        className={`w-full ${size === 'lg' ? 'max-w-lg' : 'max-w-md'} max-h-[90vh] overflow-y-auto rounded-2xl bg-slate-900 p-6 shadow-2xl border border-slate-700/80`}
      >
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <h2 className="text-base font-bold text-white">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          <ErrorBanner message={error ?? null} />
          {children}
          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="rounded-xl border border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-xs font-bold text-slate-950 shadow-lg shadow-cyan-500/20 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-50"
            >
              {loading ? 'Guardando...' : submitLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
