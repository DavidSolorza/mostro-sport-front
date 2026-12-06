import React, { useEffect, useRef, useState } from 'react';
import { CheckCheck, Send, MessageCircle } from 'lucide-react';
import { Conversacion, MAX_LONGITUD_MENSAJE, Mensaje } from '../domain/chatModels';
import { etiquetaDia, formatHora, iniciales, mismoDia } from './chatFormat';

interface Props {
  conversacion: Conversacion | null;
  mensajes: Mensaje[];
  hayMas: boolean;
  cargando: boolean;
  enviando: boolean;
  onCargarMas: () => void;
  onEnviar: (texto: string) => Promise<boolean>;
}

export const ConversacionActivaPanel: React.FC<Props> = ({
  conversacion,
  mensajes,
  hayMas,
  cargando,
  enviando,
  onCargarMas,
  onEnviar,
}) => {
  const [texto, setTexto] = useState('');
  const finRef = useRef<HTMLDivElement>(null);

  // Mantiene visible el último mensaje al abrir una conversación o al llegar uno nuevo.
  useEffect(() => {
    finRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [mensajes.length, conversacion?.id]);

  useEffect(() => setTexto(''), [conversacion?.id]);

  if (!conversacion) {
    return (
      <section className="flex min-h-0 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center shadow-sm">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
          <MessageCircle className="h-6 w-6" />
        </span>
        <p className="text-sm font-semibold text-slate-700">Selecciona una conversación</p>
        <p className="max-w-xs text-xs text-slate-500">
          Elige un chat de la lista o inicia uno nuevo con el correo de otro hincha.
        </p>
      </section>
    );
  }

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!texto.trim() || enviando) return;
    const ok = await onEnviar(texto);
    if (ok) setTexto('');
  };

  return (
    <section className="flex min-h-0 flex-col rounded-xl border border-slate-200 bg-white shadow-sm">
      <header className="flex items-center gap-3 border-b border-slate-200 p-4">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
          {iniciales(conversacion.otroUsuario.nombre)}
        </span>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h2 className="truncate text-sm font-bold text-slate-900">{conversacion.otroUsuario.nombre}</h2>
            <span className="rounded-full border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold text-indigo-700">
              Hincha
            </span>
          </div>
          <p className="text-[11px] text-slate-500">Conversación privada entre dos personas</p>
        </div>
      </header>

      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-slate-50 p-4" aria-live="polite">
        {hayMas && (
          <div className="text-center">
            <button
              type="button"
              onClick={onCargarMas}
              disabled={cargando}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100 disabled:opacity-50"
            >
              Cargar mensajes anteriores
            </button>
          </div>
        )}
        {cargando && <p className="text-center text-xs text-slate-400">Cargando mensajes...</p>}
        {!cargando && mensajes.length === 0 && (
          <p className="pt-8 text-center text-xs text-slate-400">Aún no hay mensajes. ¡Saluda para empezar!</p>
        )}

        {mensajes.map((m, i) => {
          const previo = mensajes[i - 1];
          const separador = !previo || !mismoDia(previo.fechaEnvio, m.fechaEnvio);
          return (
            <React.Fragment key={m.id}>
              {separador && (
                <div className="flex items-center gap-3 py-1" role="separator">
                  <span className="h-px flex-1 bg-slate-200" />
                  <span className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                    {etiquetaDia(m.fechaEnvio)}
                  </span>
                  <span className="h-px flex-1 bg-slate-200" />
                </div>
              )}
              <div className={`flex ${m.propio ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm shadow-sm ${
                    m.propio ? 'rounded-br-sm bg-indigo-600 text-white' : 'rounded-bl-sm bg-white text-slate-800 border border-slate-200'
                  }`}
                >
                  <p className="whitespace-pre-wrap break-words">{m.contenido}</p>
                  <p className={`mt-1 flex items-center justify-end gap-1 text-[10px] ${m.propio ? 'text-indigo-100' : 'text-slate-400'}`}>
                    {formatHora(m.fechaEnvio)}
                    {m.propio && (
                      <CheckCheck
                        className={`h-3.5 w-3.5 ${m.leido ? 'text-emerald-300' : 'text-indigo-200'}`}
                        aria-label={m.leido ? 'Leído' : 'Enviado'}
                      />
                    )}
                  </p>
                </div>
              </div>
            </React.Fragment>
          );
        })}
        <div ref={finRef} />
      </div>

      <form onSubmit={enviar} className="flex items-center gap-2 border-t border-slate-200 bg-white p-3">
        <input
          type="text"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          maxLength={MAX_LONGITUD_MENSAJE}
          placeholder="Escribe un mensaje..."
          aria-label="Escribe un mensaje"
          className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-600 focus:outline-none"
        />
        <button
          type="submit"
          disabled={enviando || !texto.trim()}
          className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Send className="h-4 w-4" />
          Enviar
        </button>
      </form>
    </section>
  );
};
