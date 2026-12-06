import React from 'react';
import { Calendar, Edit2, Eye, Shield, Users } from 'lucide-react';
import { Equipo } from '../domain/equipoModels';
import { toDateInput } from '../../shared/pagination';
import { ActivoBadge } from '../../shared/ui/StatusBadge';

interface Props {
  equipo: Equipo | null;
  onDetail: (e: Equipo) => void;
  onEdit: (e: Equipo) => void;
}

export const EquipoDetailPanel: React.FC<Props> = ({ equipo, onDetail, onEdit }) => {
  if (!equipo) {
    return (
      <div className="bg-slate-900/75 backdrop-blur-md rounded-2xl border border-slate-800/80 p-8 text-center shadow-xl">
        <Users className="mx-auto h-8 w-8 text-slate-600 mb-2" />
        <p className="text-xs font-semibold text-slate-300">Detalle del equipo</p>
        <p className="text-[11px] text-slate-500 mt-1">Selecciona un equipo de la tabla para inspeccionar su ficha.</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-900/75 backdrop-blur-md rounded-2xl border border-slate-800/80 p-5 shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Detalle del equipo</span>
        <ActivoBadge activo={equipo.activo ?? true} />
      </div>

      <div className="flex items-center gap-4">
        <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-amber-500/25 to-cyan-500/25 border border-amber-400/40 flex items-center justify-center text-lg font-extrabold text-amber-300">
          {equipo.nombre.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0">
          <h3 className="text-base font-bold text-white truncate">{equipo.nombre}</h3>
          <p className="text-xs text-cyan-300 font-medium">{equipo.genero ?? 'Sin categoria'}</p>
          <p className="text-[11px] text-slate-500">ID #{equipo.id}</p>
        </div>
      </div>

      <div className="space-y-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 p-3.5 text-xs">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-slate-400"><Calendar className="h-3.5 w-3.5 text-cyan-400" /> Creacion</span>
          <span className="text-slate-200">{toDateInput(equipo.fechaCreacion) || '-'}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-slate-400"><Shield className="h-3.5 w-3.5 text-cyan-400" /> Genero</span>
          <span className="text-slate-200">{equipo.genero ?? 'Sin especificar'}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 pt-1">
        <button
          type="button"
          onClick={() => onDetail(equipo)}
          className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-2 text-xs font-bold text-slate-950 shadow-lg shadow-cyan-500/20 hover:from-cyan-400 hover:to-blue-500"
        >
          <Eye className="h-3.5 w-3.5" /> Ver plantilla
        </button>
        <button
          type="button"
          onClick={() => onEdit(equipo)}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-700"
        >
          <Edit2 className="h-3.5 w-3.5" /> Editar
        </button>
      </div>
    </div>
  );
};
