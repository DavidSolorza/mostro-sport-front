import React, { forwardRef, useState } from 'react';
import { Info, Search } from 'lucide-react';
import { Destinatario } from '../domain/chatModels';
import { iniciales } from './chatFormat';

interface Props {
  destinatario: Destinatario | null;
  buscando: boolean;
  onBuscar: (correo: string) => void;
  onIniciar: (correo: string) => void;
  onLimpiar: () => void;
}

export const NuevaConversacionPanel = forwardRef<HTMLInputElement, Props>(
  ({ destinatario, buscando, onBuscar, onIniciar, onLimpiar }, inputRef) => {
    const [correo, setCorreo] = useState('');
    const [iniciando, setIniciando] = useState(false);

    const buscar = (e: React.FormEvent) => {
      e.preventDefault();
      if (!correo.trim()) return;
      onBuscar(correo);
    };

    const iniciar = async () => {
      setIniciando(true);
      try {
        await onIniciar(correo);
        setCorreo('');
      } finally {
        setIniciando(false);
      }
    };

    return (
      <section className="flex min-h-0 flex-col gap-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div>
          <h2 className="text-base font-bold text-slate-900">Iniciar conversación</h2>
          <p className="mt-1 text-xs text-slate-500">Busca a otro hincha o jugador por su correo electrónico.</p>
        </div>

        <form onSubmit={buscar} className="space-y-3">
          <label className="block">
            <span className="text-xs font-medium text-slate-700">
              Correo electrónico del destinatario <span className="text-rose-500">*</span>
            </span>
            <input
              ref={inputRef}
              type="email"
              required
              value={correo}
              onChange={(e) => {
                setCorreo(e.target.value);
                if (destinatario) onLimpiar();
              }}
              placeholder="usuario@ejemplo.com"
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-600 focus:outline-none"
            />
          </label>
          <button
            type="submit"
            disabled={buscando || !correo.trim()}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-100 disabled:opacity-50"
          >
            <Search className="h-3.5 w-3.5" />
            {buscando ? 'Buscando...' : 'Buscar destinatario'}
          </button>
        </form>

        {destinatario && (
          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
              {iniciales(destinatario.nombre)}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-900">{destinatario.nombre}</p>
              <span className="mt-1 inline-block rounded-full border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700">
                Hincha
              </span>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={iniciar}
          disabled={!destinatario || iniciando}
          className="rounded-lg bg-indigo-600 px-3 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Iniciar chat
        </button>

        <div className="mt-auto flex gap-2 border-t border-slate-200 pt-4 text-xs text-slate-500">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
          <p>Las conversaciones son privadas entre dos personas. Si ya existe un chat con esa persona, se abrirá el existente.</p>
        </div>
      </section>
    );
  },
);

NuevaConversacionPanel.displayName = 'NuevaConversacionPanel';
