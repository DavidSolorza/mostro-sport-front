import { sportsHttpClient } from '../../../../core/http/sportsHttpClient';
import { buildQuery, Page, PageQuery } from '../../shared/pagination';
import { CreatePelotaDto, Pelota } from '../domain/pelotaModels';

export const pelotasService = {
  async listar(q: PageQuery): Promise<Page<Pelota>> {
    const res = await sportsHttpClient.get<Page<Pelota> | Pelota[]>(`/pelotas${buildQuery({ page: q.page, size: q.size })}`);
    return Array.isArray(res) ? { content: res, totalElements: res.length } : res;
  },

  crear: (dto: CreatePelotaDto): Promise<Pelota> => sportsHttpClient.post<Pelota>('/pelotas', dto),
  actualizar: (id: number, dto: Partial<CreatePelotaDto>): Promise<Pelota> => sportsHttpClient.patch<Pelota>(`/pelotas/${id}`, dto),
  eliminar: (id: number): Promise<void> => sportsHttpClient.delete<void>(`/pelotas/${id}`),
};
