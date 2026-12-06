export interface Deporte {
  id: number;
  nombre: string;
  descripcion?: string | null;
  deportePadreId?: number | null;
  activo?: boolean;
}

export interface CreateDeporteDto {
  nombre: string;
  descripcion?: string;
  deportePadreId?: number;
}

export interface DeporteFiltros {
  nombre?: string;
  activo?: '' | 'true' | 'false';
}
