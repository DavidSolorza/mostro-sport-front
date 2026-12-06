import React, { useRef } from 'react';
import { MessageCircle } from 'lucide-react';
import { useChat } from '../application/useChat';
import { ErrorBanner, SuccessBanner } from '../../shared/ui/ErrorBanner';
import { ConversacionesPanel } from './ConversacionesPanel';
import { ConversacionActivaPanel } from './ConversacionActivaPanel';
import { NuevaConversacionPanel } from './NuevaConversacionPanel';

/** Chat de hinchas (HU-GH-01): conversaciones privadas en tiempo real entre dos usuarios. */
export const ChatPage: React.FC = () => {
  const chat = useChat();
  const correoRef = useRef<HTMLInputElement>(null);

  const nuevoChat = () => {
    chat.setError(null);
    correoRef.current?.focus();
  };

  return (
    <div className="space-y-4">
      <header className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-lg border border-indigo-100 bg-indigo-50 p-2.5 text-indigo-600">
            <MessageCircle className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">Chat de hinchas</h1>
            <p className="mt-0.5 text-xs text-slate-500">Conversa con hinchas y jugadores de la plataforma</p>
          </div>
        </div>
        <span
          className={`inline-flex items-center gap-2 self-start rounded-full px-3 py-1 text-xs font-semibold sm:self-auto ${
            chat.tiempoReal ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
          }`}
          role="status"
        >
          <span className={`h-2 w-2 rounded-full ${chat.tiempoReal ? 'bg-emerald-500' : 'bg-slate-400'}`} />
          {chat.tiempoReal ? 'Tiempo real conectado' : 'Sin conexión en tiempo real'}
        </span>
      </header>

      <ErrorBanner message={chat.error} onClose={() => chat.setError(null)} />
      <SuccessBanner message={chat.aviso} onClose={() => chat.setAviso(null)} />

      <div className="grid grid-cols-1 gap-4 lg:h-[calc(100vh-15rem)] lg:min-h-[560px] lg:grid-cols-[300px_minmax(0,1fr)] xl:grid-cols-[320px_minmax(0,1fr)_300px]">
        <ConversacionesPanel
          conversaciones={chat.conversaciones}
          activaId={chat.activa?.id ?? null}
          cargando={chat.cargandoLista}
          onSeleccionar={chat.seleccionarConversacion}
          onNuevoChat={nuevoChat}
        />

        <ConversacionActivaPanel
          conversacion={chat.activa}
          mensajes={chat.mensajes}
          hayMas={chat.hayMasMensajes}
          cargando={chat.cargandoMensajes}
          enviando={chat.enviando}
          onCargarMas={chat.cargarMensajesAnteriores}
          onEnviar={chat.enviarMensaje}
        />

        <div className="xl:block lg:col-span-2 xl:col-span-1">
          <NuevaConversacionPanel
            ref={correoRef}
            destinatario={chat.destinatario}
            buscando={chat.buscando}
            onBuscar={chat.buscarDestinatario}
            onIniciar={chat.iniciarConversacion}
            onLimpiar={chat.limpiarDestinatario}
          />
        </div>
      </div>
    </div>
  );
};
