export interface DetallePedidoRead {
  producto_id: number;
  cantidad: number;
  nombre_snapshot: string;
  precio_snapshot: number;
  subtotal_snap: number;
  personalizacion: number[] | null;
}

export interface UsuarioInfo {
  id: number;
  nombre: string;
  apellido: string;
  email: string;
}

export interface PedidoRead {
  id: number;
  usuario_id: number;
  direccion_id: number | null;
  estado_codigo: string;
  forma_pago_codigo: string;
  subtotal: number;
  descuento: number;
  costo_envio: number;
  total: number;
  notas: string | null;
  direccion_snapshot: Record<string, unknown> | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  detalles: DetallePedidoRead[] | null;
  usuario: UsuarioInfo | null;
}

export interface HistorialRead {
  id: number;
  pedido_id: number;
  estado_desde: string | null;
  estado_hacia: string;
  usuario_id: number | null;
  motivo: string | null;
  es_sistema: boolean;
  created_at: string;
}

export interface PedidoAvanzarResponse {
  id: number;
  estado_anterior: string;
  estado_actual: string;
  mensaje: string;
}

export interface PedidoCancelarResponse {
  id: number;
  estado_anterior: string;
  estado_actual: string;
  mensaje: string;
}

export const ESTADOS = ["PENDIENTE", "CONFIRMADO", "EN_PREP", "ENTREGADO", "CANCELADO"] as const;
export type EstadoPedido = (typeof ESTADOS)[number];

export const ESTADO_LABELS: Record<EstadoPedido, string> = {
  PENDIENTE: "Pendiente",
  CONFIRMADO: "Confirmado",
  EN_PREP: "En preparacion",
  ENTREGADO: "Entregado",
  CANCELADO: "Cancelado",
};

export interface ItemPedidoRequest {
  producto_id: number;
  cantidad: number;
  nombre_snapshot: string;
  precio_snapshot: number;
  personalizacion?: number[] | null;
}

export interface PedidoCreateRequest {
  forma_pago_codigo: string;
  subtotal: number;
  descuento?: number;
  costo_envio?: number;
  notas?: string | null;
  detalles: ItemPedidoRequest[];
}

export const ESTADO_COLORS: Record<EstadoPedido, string> = {
  PENDIENTE: "bg-yellow-100 text-yellow-800",
  CONFIRMADO: "bg-blue-100 text-blue-800",
  EN_PREP: "bg-purple-100 text-purple-800",
  ENTREGADO: "bg-green-100 text-green-800",
  CANCELADO: "bg-red-100 text-red-800",
};
