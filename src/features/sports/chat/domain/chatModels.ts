export interface Mensaje {
  id: number;
  conversacionId: number;
  emisorId: number;
  contenido: string;
  fechaEnvio: string;
  leido: boolean;
  /** true si lo envió el usuario que consulta (lo calcula el backend). */
  propio: boolean;
}

export interface OtroUsuario {
  aficionadoId: number;
  nombre: string;
}

export interface Conversacion {
  id: number;
  creadaEn: string;
  otroUsuario: OtroUsuario;
  ultimoMensaje: Mensaje | null;
  noLeidos: number;
}

export interface Destinatario {
  aficionadoId: number;
  nombre: string;
  roles: string[];
}

export interface PaginaMensajes {
  content: Mensaje[];
  totalElements: number;
  page: number;
  size: number;
}

export interface CrearConversacionRespuesta {
  conversacion: Conversacion;
  creada: boolean;
}

/** Eventos que el servidor emite por Socket.IO (namespace /chat). */
export interface MensajeNuevoEvento {
  conversacionId: number;
  mensaje: Mensaje;
}

export interface MensajesLeidosEvento {
  conversacionId: number;
}

export const MAX_LONGITUD_MENSAJE = 1000;
