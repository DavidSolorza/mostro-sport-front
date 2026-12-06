import React from 'react';
import { Calendar, Edit2, Eye, FileText, Power, Shield, UserRound } from 'lucide-react';
import { Jugador } from '../domain/jugadorModels';
import { toDateInput } from '../../shared/pagination';
import { ActivoBadge } from '../../shared/ui/StatusBadge';

interface Props {
  jugador: Jugador | null;
  onView: (j: Jugador) => void;
  onEdit: (j: Jugador) => void;
  onToggle: (j: Jugador) => void;
}

export const JugadorDetailPanel: React.FC<Props> = ({ jugador, onView, onEdit, onToggle }) => {
  if (!jugador) {
    return (
      <div className="bg-slate-900/75 backdrop-blur-md rounded-2xl border border-slate-800/80 p-8 text-center shadow-xl">
        <UserRound className="mx-auto h-8 w-8 text-slate-600 mb-2" />
        <p className="text-xs font-semibold text-slate-300">Detalle del jugador</p>
        <p className="text-[11px] text-slate-500 mt-1">Selecciona un jugador de la lista para ver su ficha.</p>
      </div>
    );
  }

  const fullName = `${jugador.nombre} ${jugador.apellido ?? ''}`.trim();

  return (
    <div className="bg-slate-900/75 backdrop-blur-md rounded-2xl border border-slate-800/80 p-5 shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Detalle del jugador</span>
        <ActivoBadge activo={jugador.activo ?? true} />
      </div>

      <div className="flex items-center gap-4">
        <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-cyan-500/25 to-blue-600/25 border border-cyan-500/40 flex items-center justify-center text-lg font-extrabold text-cyan-300">
          {jugador.nombre.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0">
          <h3 className="text-base font-bold text-white truncate">{fullName}</h3>
          <p className="text-xs text-amber-300 font-medium">{jugador.posicion?.nombre ?? 'Sin posicion'}</p>
          <p className="text-[11px] text-slate-500">ID #{jugador.id}</p>
        </div>
      </div>

      <div className="space-y-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 p-3.5 text-xs">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-slate-400"><FileText className="h-3.5 w-3.5 text-cyan-400" /> Documento</span>
          <span className="font-mono text-slate-200">{jugador.documento}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-slate-400"><Calendar className="h-3.5 w-3.5 text-cyan-400" /> Nacimiento</span>
          <span className="text-slate-200">{toDateInput(jugador.fechaNacimiento) || '-'}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-slate-400"><Shield className="h-3.5 w-3.5 text-cyan-400" /> Posicion</span>
          <span className="text-slate-200">{jugador.posicion?.nombre ?? 'No asignada'}</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 pt-1">
        <button
          type="button"
          onClick={() => onView(jugador)}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-cyan-500/30 bg-cyan-500/10 py-2 text-[11px] font-semibold text-cyan-300 hover:bg-cyan-500/20"
        >
          <Eye className="h-3.5 w-3.5" /> Perfil
        </button>
        <button
          type="button"
          onClick={() => onEdit(jugador)}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/80 py-2 text-[11px] font-semibold text-slate-200 hover:bg-slate-700"
        >
          <Edit2 className="h-3.5 w-3.5" /> Editar
        </button>
        <button
          type="button"
          onClick={() => onToggle(jugador)}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 py-2 text-[11px] font-semibold text-rose-300 hover:bg-rose-500/20"
        >
          <Power className="h-3.5 w-3.5" /> {jugador.activo === false ? 'Activar' : 'Estado'}
        </button>
      </div>
    </div>
  );
};
