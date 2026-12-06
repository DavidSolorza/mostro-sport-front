import { sportsHttpClient } from '../../../../core/http/sportsHttpClient';
import { asArray, buildQuery, Page, PageQuery, SELECT_PAGE_SIZE, FIRST_PAGE } from '../../shared/pagination';
import { fromJoin } from '../../shared/joinRows';
import { CreateDeporteDto, Deporte, DeporteFiltros } from '../domain/deporteModels';
import { Equipo } from '../../equipos/domain/equipoModels';

export const deportesService = {
  async listarActivos(): Promise<Deporte[]> {
    const res = await sportsHttpClient.get<Page<Deporte> | Deporte[]>(
      `/deportes${buildQuery({ page: FIRST_PAGE, size: SELECT_PAGE_SIZE, activo: true })}`
    );
    return asArray(res);
  },

  async listar(filtros: DeporteFiltros, q: PageQuery): Promise<Page<Deporte>> {
    const query = buildQuery({
      page: q.page,
      size: q.size,
      nombre: filtros.nombre || undefined,
      activo: filtros.activo === '' ? undefined : filtros.activo === 'true',
    });
    const res = await sportsHttpClient.get<Page<Deporte> | Deporte[]>(`/deportes${query}`);
    return Array.isArray(res) ? { content: res, totalElements: res.length } : res;
  },

  async subdeportes(deporteId: number): Promise<Deporte[]> {
    const res = await sportsHttpClient.get<Deporte[] | Page<Deporte>>(`/deportes/${deporteId}/subdeportes`);
    return asArray(res);
  },

  async equiposDeDeporte(deporteId: number): Promise<Equipo[]> {
    const res = await sportsHttpClient.get<unknown[] | Page<unknown>>(`/deportes/${deporteId}/equipos`);
    return fromJoin<Equipo>(asArray(res), 'equipo');
  },

  crear: (dto: CreateDeporteDto): Promise<Deporte> => sportsHttpClient.post<Deporte>('/deportes', dto),
  actualizar: (id: number, dto: Partial<CreateDeporteDto>): Promise<Deporte> => sportsHttpClient.put<Deporte>(`/deportes/${id}`, dto),
  cambiarEstado: (id: number, activo: boolean): Promise<Deporte> => sportsHttpClient.patch<Deporte>(`/deportes/${id}/estado`, { activo }),
  eliminar: (id: number): Promise<void> => sportsHttpClient.delete<void>(`/deportes/${id}`),
};
