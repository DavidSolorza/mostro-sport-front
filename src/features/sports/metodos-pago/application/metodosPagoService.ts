import { sportsHttpClient } from '../../../../core/http/sportsHttpClient';
import { buildQuery, Page, PageQuery } from '../../shared/pagination';
import { CreateMetodoPagoDto, MetodoPago } from '../domain/metodoPagoModels';

export const metodosPagoService = {
  async listar(q: PageQuery): Promise<Page<MetodoPago>> {
    const res = await sportsHttpClient.get<Page<MetodoPago> | MetodoPago[]>(`/metodos-pago${buildQuery({ page: q.page, size: q.size })}`);
    return Array.isArray(res) ? { content: res, totalElements: res.length } : res;
  },

  crear: (dto: CreateMetodoPagoDto): Promise<MetodoPago> => sportsHttpClient.post<MetodoPago>('/metodos-pago', dto),
  actualizar: (id: number, dto: Partial<CreateMetodoPagoDto>): Promise<MetodoPago> => sportsHttpClient.put<MetodoPago>(`/metodos-pago/${id}`, dto),
  eliminar: (id: number): Promise<void> => sportsHttpClient.delete<void>(`/metodos-pago/${id}`),
};
