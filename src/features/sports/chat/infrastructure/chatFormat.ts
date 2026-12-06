const sameDay = (a: Date, b: Date): boolean =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

export const formatHora = (iso: string): string =>
  new Date(iso).toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });

/** Hora si es hoy, "Ayer" si fue ayer, o fecha corta en otro caso (lista de conversaciones). */
export const formatFechaLista = (iso: string): string => {
  const fecha = new Date(iso);
  const hoy = new Date();
  const ayer = new Date(hoy);
  ayer.setDate(hoy.getDate() - 1);
  if (sameDay(fecha, hoy)) return formatHora(iso);
  if (sameDay(fecha, ayer)) return 'Ayer';
  return fecha.toLocaleDateString('es-CO', { day: '2-digit', month: '2-digit' });
};

/** Separador de día en el hilo de mensajes: "Hoy", "Ayer" o fecha completa. */
export const etiquetaDia = (iso: string): string => {
  const fecha = new Date(iso);
  const hoy = new Date();
  const ayer = new Date(hoy);
  ayer.setDate(hoy.getDate() - 1);
  if (sameDay(fecha, hoy)) return 'Hoy';
  if (sameDay(fecha, ayer)) return 'Ayer';
  return fecha.toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' });
};

export const mismoDia = (a: string, b: string): boolean => sameDay(new Date(a), new Date(b));

export const iniciales = (nombre: string): string =>
  nombre
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('') || '?';
