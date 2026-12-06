import { sportsHttpClient } from '../../../../core/http/sportsHttpClient';
import { asArray, buildQuery, FIRST_PAGE, Page, SELECT_PAGE_SIZE } from '../../shared/pagination';
import {
  AsignarHabilidadDto,
  CreateHabilidadDto,
  HabilidadCatalogo,
  HabilidadJugador,
  HabilidadJugadorRaw,
} from '../domain/habilidadModels';

export function normalizarHabilidadJugador(raw: HabilidadJugadorRaw, jugadorIdFallback = 0): HabilidadJugador {
  const id_habilidad = Number(raw.habilidadId ?? raw.habilidad?.id ?? raw.habilidad?.id_habilidad ?? raw.id_habilidad ?? 0);
  const id_jugador = Number(raw.jugadorId ?? raw.jugador?.id ?? raw.jugador?.id_jugador ?? raw.id_jugador ?? jugadorIdFallback);
  const nombre = raw.habilidad?.nombre ?? raw.habilidadNombre;
  return {
    id_jugador,
    id_habilidad,
    nivel: raw.nivel ?? null,
    habilidad: nombre ? { id_habilidad, nombre, descripcion: raw.habilidad?.descripcion ?? raw.habilidadDescripcion } : undefined,
  };
}

export const habilidadesService = {
  async listarCatalogo(): Promise<HabilidadCatalogo[]> {
    const res = await sportsHttpClient.get<HabilidadCatalogo[] | Page<HabilidadCatalogo>>(
      `/habilidades${buildQuery({ page: FIRST_PAGE, size: SELECT_PAGE_SIZE })}`
    );
    return asArray(res);
  },

  crearCatalogo: (dto: CreateHabilidadDto): Promise<HabilidadCatalogo> =>
    sportsHttpClient.post<HabilidadCatalogo>('/habilidades', dto),

  actualizarCatalogo: (id: number, dto: Partial<CreateHabilidadDto>): Promise<HabilidadCatalogo> =>
    sportsHttpClient.put<HabilidadCatalogo>(`/habilidades/${id}`, dto),

  eliminarCatalogo: (id: number): Promise<void> =>
    sportsHttpClient.delete<void>(`/habilidades/${id}`),

  async getHabilidadesPorJugador(jugadorId: number): Promise<HabilidadJugador[]> {
    const res = await sportsHttpClient.get<HabilidadJugadorRaw[] | Page<HabilidadJugadorRaw>>(
      `/habilidades-jugador/${jugadorId}`
    );
    return asArray(res)
      .map((r) => normalizarHabilidadJugador(r, jugadorId))
      .filter((h) => h.id_habilidad > 0);
  },

  async asignarHabilidad(dto: AsignarHabilidadDto): Promise<HabilidadJugador> {
    const payload: AsignarHabilidadDto = { jugadorId: dto.jugadorId, habilidadId: dto.habilidadId };
    if (dto.nivel !== undefined) payload.nivel = dto.nivel;
    const res = await sportsHttpClient.post<HabilidadJugadorRaw>('/habilidades-jugador', payload);
    return normalizarHabilidadJugador(res ?? {}, dto.jugadorId);
  },

  async eliminarHabilidad(jugadorId: number, habilidadId: number): Promise<void> {
    return sportsHttpClient.delete(`/habilidades-jugador/${jugadorId}/${habilidadId}`);
  },
};
