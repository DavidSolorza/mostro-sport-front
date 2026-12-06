export interface Pelota {
  id: number;
  referencia: string;
  marca?: string | null;
}

export interface CreatePelotaDto {
  referencia: string;
  marca?: string;
}
