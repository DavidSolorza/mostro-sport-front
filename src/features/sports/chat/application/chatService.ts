import { sportsHttpClient } from '../../../../core/http/sportsHttpClient';
import {
  Conversacion,
  CrearConversacionRespuesta,
  Destinatario,
  Mensaje,
  PaginaMensajes,
} from '../domain/chatModels';

/** Chat entre usuarios (HU-GH-01). REST para consultas; Socket.IO para envío en tiempo real. */
export const chatService = {
  listarConversaciones(): Promise<Conversacion[]> {
    return sportsHttpClient.get<Conversacion[]>('/chat/conversaciones');
  },

  buscarDestinatario(correo: string): Promise<Destinatario> {
    return sportsHttpClient.get<Destinatario>(`/chat/destinatarios?correo=${encodeURIComponent(correo.trim())}`);
  },

  crearConversacion(correo: string): Promise<CrearConversacionRespuesta> {
    return sportsHttpClient.post<CrearConversacionRespuesta>('/chat/conversaciones', { correo: correo.trim() });
  },

  listarMensajes(conversacionId: number, page = 0, size = 50): Promise<PaginaMensajes> {
    return sportsHttpClient.get<PaginaMensajes>(
      `/chat/conversaciones/${conversacionId}/mensajes?page=${page}&size=${size}`,
    );
  },

  /** Envío por REST: respaldo cuando el socket no está conectado. */
  enviarMensaje(conversacionId: number, contenido: string): Promise<Mensaje> {
    return sportsHttpClient.post<Mensaje>(`/chat/conversaciones/${conversacionId}/mensajes`, { contenido });
  },

  marcarLeidos(conversacionId: number): Promise<{ marcados: number }> {
    return sportsHttpClient.patch<{ marcados: number }>(`/chat/conversaciones/${conversacionId}/leidos`);
  },
};
