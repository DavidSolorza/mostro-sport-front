import React, { useMemo, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { Conversacion } from '../domain/chatModels';
import { formatFechaLista, iniciales } from './chatFormat';

interface Props {
  conversaciones: Conversacion[];
  activaId: number | null;
  cargando: boolean;
  onSeleccionar: (id: number) => void;
  onNuevoChat: () => void;
}

export const ConversacionesPanel: React.FC<Props> = ({
  conversaciones,
  activaId,
  cargando,
  onSeleccionar,
  onNuevoChat,
}) => {
  const [busqueda, setBusqueda] = useState('');

  const filtradas = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    if (!q) return conversaciones;
    return conversaciones.filter((c) => c.otroUsuario.nombre.toLowerCase().includes(q));
  }, [busqueda, conversaciones]);

  return (
    <section className="flex min-h-0 flex-col rounded-xl border border-slate-200 bg-white shadow-sm">
      <header className="space-y-3 border-b border-slate-200 p-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-bold text-slate-900">Conversaciones</h2>
          <button
            type="button"
            onClick={onNuevoChat}
            className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
          >
            <Plus className="h-3.5 w-3.5" />
            Nuevo chat
          </button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
          <input
            type="search"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar conversación..."
            aria-label="Buscar conversación"
            className="w-full rounded-lg border border-slate-300 bg-white py-1.5 pl-9 pr-3 text-xs focus:border-indigo-600 focus:outline-none"
          />
        </div>
      </header>

      <ul className="min-h-0 flex-1 divide-y divide-slate-100 overflow-y-auto" aria-label="Lista de conversaciones">
        {cargando && <li className="p-6 text-center text-xs text-slate-400">Cargando conversaciones...</li>}
        {!cargando && filtradas.length === 0 && (
          <li className="p-6 text-center text-xs text-slate-400">
            {conversaciones.length === 0
              ? 'Aún no tienes conversaciones. Inicia una con el correo de otro hincha.'
              : 'No hay conversaciones que coincidan.'}
          </li>
        )}
        {filtradas.map((c) => {
          const activa = c.id === activaId;
          return (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => onSeleccionar(c.id)}
                aria-current={activa ? 'true' : undefined}
                className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors ${
                  activa ? 'bg-indigo-50 border-l-4 border-indigo-600' : 'border-l-4 border-transparent hover:bg-slate-50'
                }`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
                  {iniciales(c.otroUsuario.nombre)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-semibold text-slate-900">{c.otroUsuario.nombre}</span>
                    <span className="shrink-0 text-[11px] text-slate-400">
                      {c.ultimoMensaje ? formatFechaLista(c.ultimoMensaje.fechaEnvio) : ''}
                    </span>
                  </span>
                  <span className="mt-0.5 flex items-center justify-between gap-2">
                    <span className="truncate text-xs text-slate-500">
                      {c.ultimoMensaje
                        ? `${c.ultimoMensaje.propio ? 'Tú: ' : ''}${c.ultimoMensaje.contenido}`
                        : 'Sin mensajes todavía'}
                    </span>
                    {c.noLeidos > 0 && (
                      <span className="flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500 px-1.5 text-[11px] font-bold text-white">
                        {c.noLeidos}
                      </span>
                    )}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
