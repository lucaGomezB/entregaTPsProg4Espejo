export type UnidadMedidaTipo = "masa" | "volumen" | "unidad" | "area";

export interface UnidadMedidaRead {
  id: number;
  nombre: string;
  simbolo: string;
  tipo: UnidadMedidaTipo;
  created_at: string;
}

export interface UnidadMedidaCreate {
  nombre: string;
  simbolo: string;
  tipo: UnidadMedidaTipo;
}

export interface UnidadMedidaUpdate {
  nombre?: string | null;
  simbolo?: string | null;
  tipo?: UnidadMedidaTipo | null;
}
