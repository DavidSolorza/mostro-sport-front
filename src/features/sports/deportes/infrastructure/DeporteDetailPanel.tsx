import React from 'react';
import { Layers, Plus, Shield } from 'lucide-react';
import { Deporte } from '../domain/deporteModels';
import { ActivoBadge } from '../../shared/ui/StatusBadge';

interface Props {
  deporte: Deporte | null;
  subdeportes: Deporte[];
  equiposCount: number;
  onAddSubdeporte: (parent: Deporte) => void;
}

export const DeporteDetailPanel: React.FC<Props> = ({ deporte, subdeportes, equiposCount, onAddSubdeporte }) => {
  if (!deporte) {
    return (
      <div className="bg-slate-900/75 backdrop-blur-md rounded-2xl border border-slate-800/80 p-8 text-center shadow-xl">
        <Shield className="mx-auto h-8 w-8 text-slate-600 mb-2" />
        <p className="text-xs font-semibold text-slate-300">Detalle del deporte</p>
        <p className="text-[11px] text-slate-500 mt-1">Selecciona un deporte para ver sus subdeportes y estadisticas.</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-900/75 backdrop-blur-md rounded-2xl border border-slate-800/80 p-5 shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Detalle del deporte</span>
        <ActivoBadge activo={deporte.activo ?? true} />
      </div>
      <div>
        <h3 className="text-base font-bold text-white">{deporte.nombre}</h3>
        <p className="text-xs text-slate-400 mt-1">{deporte.descripcion || 'Sin descripcion registrada.'}</p>
      </div>
      <div className="grid grid-cols-2 gap-2.5 text-center">
        <div className="rounded-xl bg-slate-950/60 border border-slate-800 p-3">
          <p className="text-lg font-extrabold text-cyan-300">{subdeportes.length}</p>
          <p className="text-[11px] text-slate-400">Subdeportes</p>
        </div>
        <div className="rounded-xl bg-slate-950/60 border border-slate-800 p-3">
          <p className="text-lg font-extrabold text-amber-300">{equiposCount}</p>
          <p className="text-[11px] text-slate-400">Equipos asociados</p>
        </div>
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-slate-300">
            <Layers className="h-3.5 w-3.5 text-cyan-400" /> Subdeportes asociados
          </span>
          {!deporte.deportePadreId && (
            <button type="button" onClick={() => onAddSubdeporte(deporte)} className="inline-flex items-center gap-1 text-[11px] font-semibold text-cyan-400 hover:text-cyan-300">
              <Plus className="h-3 w-3" /> Anadir
            </button>
          )}
        </div>
        {subdeportes.length === 0 ? (
          <p className="text-[11px] text-slate-500 italic">No hay subdeportes registrados.</p>
        ) : (
          <div className="flex flex-wrap gap-1.5">
            {subdeportes.map((s) => (
              <span key={s.id} className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 text-[11px] font-medium text-cyan-200">
                {s.nombre}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
