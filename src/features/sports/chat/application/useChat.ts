import { useCallback, useEffect, useRef, useState } from 'react';
import { chatService } from './chatService';
import { chatSocket } from './chatSocket';
import {
  Conversacion,
  Destinatario,
  MAX_LONGITUD_MENSAJE,
  Mensaje,
  MensajeNuevoEvento,
  MensajesLeidosEvento,
} from '../domain/chatModels';
import { toUserMessage } from '../../shared/errorMessage';

const PAGE_SIZE = 50;

const ordenarPorActividad = (lista: Conversacion[]): Conversacion[] => {
  const fecha = (c: Conversacion) => new Date(c.ultimoMensaje?.fechaEnvio ?? c.creadaEn).getTime();
  return [...lista].sort((a, b) => fecha(b) - fecha(a));
};

/** Estado completo del chat: conversaciones, mensajes de la conversación activa y tiempo real. */
export function useChat() {
  const [conversaciones, setConversaciones] = useState<Conversacion[]>([]);
  const [activaId, setActivaId] = useState<number | null>(null);
  const [mensajes, setMensajes] = useState<Mensaje[]>([]);
  const [totalMensajes, setTotalMensajes] = useState(0);
  const [paginaMensajes, setPaginaMensajes] = useState(0);
  const [cargandoLista, setCargandoLista] = useState(true);
  const [cargandoMensajes, setCargandoMensajes] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [tiempoReal, setTiempoReal] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [aviso, setAviso] = useState<string | null>(null);
  const [destinatario, setDestinatario] = useState<Destinatario | null>(null);
  const [buscando, setBuscando] = useState(false);

  // Espejos en refs para que los manejadores de socket lean el valor actual sin re-suscribirse.
  const activaRef = useRef<number | null>(null);
  const conversacionesRef = useRef<Conversacion[]>([]);
  useEffect(() => {
    conversacionesRef.current = conversaciones;
  }, [conversaciones]);

  const cargarConversaciones = useCallback(async () => {
    try {
      setConversaciones(ordenarPorActividad(await chatService.listarConversaciones()));
    } catch (err) {
      setError(toUserMessage(err));
    } finally {
      setCargandoLista(false);
    }
  }, []);

  /** Inserta o actualiza un mensaje en la conversación activa, sin duplicarlo (eco del servidor). */
  const registrarMensaje = useCallback((mensaje: Mensaje) => {
    setConversaciones((prev) =>
      ordenarPorActividad(
        prev.map((c) =>
          c.id === mensaje.conversacionId
            ? {
                ...c,
                ultimoMensaje: mensaje,
                noLeidos: !mensaje.propio && activaRef.current !== c.id ? c.noLeidos + 1 : c.noLeidos,
              }
            : c,
        ),
      ),
    );
    if (activaRef.current === mensaje.conversacionId) {
      setMensajes((prev) => (prev.some((m) => m.id === mensaje.id) ? prev : [...prev, mensaje]));
    }
  }, []);

  const marcarComoLeida = useCallback(async (conversacionId: number) => {
    try {
      await chatService.marcarLeidos(conversacionId);
      setConversaciones((prev) => prev.map((c) => (c.id === conversacionId ? { ...c, noLeidos: 0 } : c)));
    } catch {
      // No bloquea la lectura de mensajes; el contador se actualizará en la próxima carga.
    }
  }, []);

  // Conexión en tiempo real y suscripción a eventos del servidor.
  useEffect(() => {
    const socket = chatSocket.conectar();

    const onConnect = () => setTiempoReal(true);
    const onDisconnect = () => setTiempoReal(false);
    const onConnectError = () => setTiempoReal(false);
    const onErrorChat = (payload: { message?: string }) => setError(payload?.message ?? 'Error en el chat');
    const onException = (payload: { message?: string }) => setError(payload?.message ?? 'Error en el chat');

    const onMensajeNuevo = (evento: MensajeNuevoEvento) => {
      const yaListada = conversacionesRef.current.some((c) => c.id === evento.conversacionId);
      if (!yaListada) {
        // Conversación nueva iniciada por otra persona: se recarga la lista para mostrarla.
        cargarConversaciones();
      }
      registrarMensaje(evento.mensaje);
      if (activaRef.current === evento.conversacionId && !evento.mensaje.propio) {
        marcarComoLeida(evento.conversacionId);
      }
    };

    const onMensajesLeidos = (evento: MensajesLeidosEvento) => {
      if (activaRef.current !== evento.conversacionId) return;
      setMensajes((prev) => prev.map((m) => (m.propio ? { ...m, leido: true } : m)));
    };

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('connect_error', onConnectError);
    socket.on('chat:error', onErrorChat);
    socket.on('exception', onException);
    socket.on('mensaje:nuevo', onMensajeNuevo);
    socket.on('mensajes:leidos', onMensajesLeidos);
    setTiempoReal(socket.connected);

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('connect_error', onConnectError);
      socket.off('chat:error', onErrorChat);
      socket.off('exception', onException);
      socket.off('mensaje:nuevo', onMensajeNuevo);
      socket.off('mensajes:leidos', onMensajesLeidos);
      chatSocket.desconectar();
    };
  }, [cargarConversaciones, registrarMensaje, marcarComoLeida]);

  useEffect(() => {
    cargarConversaciones();
  }, [cargarConversaciones]);

  const seleccionarConversacion = useCallback(
    async (conversacionId: number) => {
      activaRef.current = conversacionId;
      setActivaId(conversacionId);
      setMensajes([]);
      setTotalMensajes(0);
      setPaginaMensajes(0);
      setCargandoMensajes(true);
      setError(null);
      try {
        const pagina = await chatService.listarMensajes(conversacionId, 0, PAGE_SIZE);
        if (activaRef.current !== conversacionId) return;
        setMensajes([...pagina.content].reverse());
        setTotalMensajes(pagina.totalElements);
        const noLeidos = conversacionesRef.current.find((c) => c.id === conversacionId)?.noLeidos ?? 0;
        if (noLeidos > 0) await marcarComoLeida(conversacionId);
      } catch (err) {
        setError(toUserMessage(err));
      } finally {
        setCargandoMensajes(false);
      }
    },
    [marcarComoLeida],
  );

  const cargarMensajesAnteriores = useCallback(async () => {
    const id = activaRef.current;
    if (id === null) return;
    const siguiente = paginaMensajes + 1;
    try {
      const pagina = await chatService.listarMensajes(id, siguiente, PAGE_SIZE);
      if (activaRef.current !== id) return;
      const anteriores = [...pagina.content].reverse();
      setMensajes((prev) => {
        const ids = new Set(prev.map((m) => m.id));
        return [...anteriores.filter((m) => !ids.has(m.id)), ...prev];
      });
      setPaginaMensajes(siguiente);
    } catch (err) {
      setError(toUserMessage(err));
    }
  }, [paginaMensajes]);

  /** Envía por Socket.IO (tiempo real); si no hay conexión, usa REST como respaldo. */
  const enviarMensaje = useCallback(
    async (texto: string): Promise<boolean> => {
      const id = activaRef.current;
      const contenido = texto.trim();
      if (id === null) return false;
      if (!contenido) {
        setError('No se permite enviar mensajes vacíos');
        return false;
      }
      if (contenido.length > MAX_LONGITUD_MENSAJE) {
        setError(`El mensaje no puede superar ${MAX_LONGITUD_MENSAJE} caracteres`);
        return false;
      }

      setEnviando(true);
      setError(null);
      try {
        const socket = chatSocket.obtener();
        if (socket?.connected) {
          const mensaje = await new Promise<Mensaje>((resolve, reject) => {
            socket
              .timeout(8000)
              .emit(
                'mensaje:enviar',
                { conversacionId: id, contenido },
                (err: Error | null, respuesta: { ok: boolean; mensaje: Mensaje } | undefined) => {
                  if (err || !respuesta?.mensaje) {
                    reject(new Error('No se pudo enviar el mensaje. Intente de nuevo.'));
                    return;
                  }
                  resolve(respuesta.mensaje);
                },
              );
          });
          registrarMensaje(mensaje);
        } else {
          registrarMensaje(await chatService.enviarMensaje(id, contenido));
        }
        return true;
      } catch (err) {
        setError(err instanceof Error ? err.message : toUserMessage(err));
        return false;
      } finally {
        setEnviando(false);
      }
    },
    [registrarMensaje],
  );

  const buscarDestinatario = useCallback(async (correo: string) => {
    setBuscando(true);
    setError(null);
    setAviso(null);
    setDestinatario(null);
    try {
      setDestinatario(await chatService.buscarDestinatario(correo));
    } catch (err) {
      setError(toUserMessage(err));
    } finally {
      setBuscando(false);
    }
  }, []);

  const iniciarConversacion = useCallback(
    async (correo: string) => {
      setError(null);
      setAviso(null);
      try {
        const { conversacion, creada } = await chatService.crearConversacion(correo);
        setConversaciones((prev) => {
          const resto = prev.filter((c) => c.id !== conversacion.id);
          return ordenarPorActividad([{ ...conversacion, noLeidos: creada ? 0 : conversacion.noLeidos }, ...resto]);
        });
        setAviso(
          creada
            ? `Conversación iniciada con ${conversacion.otroUsuario.nombre}.`
            : `Ya tenías una conversación con ${conversacion.otroUsuario.nombre}; se abrió la existente.`,
        );
        setDestinatario(null);
        await seleccionarConversacion(conversacion.id);
      } catch (err) {
        setError(toUserMessage(err));
      }
    },
    [seleccionarConversacion],
  );

  const activa = conversaciones.find((c) => c.id === activaId) ?? null;

  return {
    conversaciones,
    activa,
    mensajes,
    hayMasMensajes: mensajes.length < totalMensajes,
    cargandoLista,
    cargandoMensajes,
    enviando,
    tiempoReal,
    error,
    aviso,
    destinatario,
    buscando,
    setError,
    setAviso,
    seleccionarConversacion,
    cargarMensajesAnteriores,
    enviarMensaje,
    buscarDestinatario,
    iniciarConversacion,
    limpiarDestinatario: () => setDestinatario(null),
  };
}
