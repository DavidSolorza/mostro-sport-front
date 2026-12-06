export interface MetodoPago {
  id: number;
  nombre: string;
  descripcion?: string | null;
}

export interface CreateMetodoPagoDto {
  nombre: string;
  descripcion?: string;
}
