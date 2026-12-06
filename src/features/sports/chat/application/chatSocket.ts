import { io, Socket } from 'socket.io-client';
import { ENV_CONFIG } from '../../../../core/config/env';

let socket: Socket | null = null;

/**
 * Conexión única al namespace /chat de ms_negocio. El JWT viaja en `auth.token`;
 * al ser una función, se lee en cada reconexión (si el token cambió, se usa el nuevo).
 */
export const chatSocket = {
  conectar(): Socket {
    if (!socket) {
      socket = io(`${ENV_CONFIG.SPORTS_SOCKET_URL}/chat`, {
        auth: (callback) => {
          callback({ token: localStorage.getItem(ENV_CONFIG.STORAGE_KEYS.ACCESS_TOKEN) ?? '' });
        },
        transports: ['websocket'],
        reconnectionAttempts: 5,
      });
    }
    if (!socket.connected) socket.connect();
    return socket;
  },

  desconectar(): void {
    socket?.disconnect();
    socket = null;
  },

  obtener(): Socket | null {
    return socket;
  },
};
