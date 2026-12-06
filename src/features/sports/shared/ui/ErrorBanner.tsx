import React from 'react';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';

interface BannerProps {
  message: string | null;
  onClose?: () => void;
}

export const ErrorBanner: React.FC<BannerProps> = ({ message, onClose }) => {
  if (!message) return null;
  return (
    <div role="alert" className="flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-950/60 p-3.5 text-xs text-rose-200 shadow-lg">
      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-400" />
      <span className="flex-1">{message}</span>
      {onClose && (
        <button type="button" onClick={onClose} aria-label="Cerrar" className="text-rose-400 hover:text-rose-200">
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};

export const SuccessBanner: React.FC<BannerProps> = ({ message, onClose }) => {
  if (!message) return null;
  return (
    <div role="status" className="flex items-start gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-950/50 p-3.5 text-xs text-emerald-200 shadow-lg">
      <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-400" />
      <span className="flex-1">{message}</span>
      {onClose && (
        <button type="button" onClick={onClose} aria-label="Cerrar" className="text-emerald-400 hover:text-emerald-200">
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};
