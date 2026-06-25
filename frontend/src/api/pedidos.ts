import { api } from "./client";
import type { PaginatedResponse } from "../types/PaginatedResponse";
import type {
  PedidoRead,
  HistorialRead,
  PedidoAvanzarResponse,
  PedidoCancelarResponse,
  PedidoCreateRequest,
} from "../types/Pedido";

export function getPedidos(skip = 0, limit = 100) {
  return api.get<PaginatedResponse<PedidoRead>>(`/pedidos?skip=${skip}&limit=${limit}`);
}

export function getPedidosActivos(skip = 0, limit = 100, sortBy = "id", sortOrder = "desc") {
  return api.get<PaginatedResponse<PedidoRead>>(
    `/pedidos/activos?skip=${skip}&limit=${limit}&sort_by=${sortBy}&sort_order=${sortOrder}`
  );
}

export function getPedidosHistorial(skip = 0, limit = 100, sortBy = "id", sortOrder = "desc") {
  return api.get<PaginatedResponse<PedidoRead>>(
    `/pedidos/historial?skip=${skip}&limit=${limit}&sort_by=${sortBy}&sort_order=${sortOrder}`
  );
}

export function getPedidoById(id: number) {
  return api.get<PedidoRead>(`/pedidos/${id}`);
}

export function getHistorialPedido(id: number) {
  return api.get<HistorialRead[]>(`/pedidos/${id}/historial`);
}

export function createPedido(data: PedidoCreateRequest) {
  return api.post<PedidoRead>("/pedidos", data);
}

export function avanzarPedido(id: number) {
  return api.patch<PedidoAvanzarResponse>(`/pedidos/${id}/avanzar`, {});
}

export function cancelarPedido(id: number, motivo: string) {
  return api.patch<PedidoCancelarResponse>(`/pedidos/${id}/cancelar`, { motivo });
}

export function deletePedido(id: number) {
  return api.delete<void>(`/pedidos/${id}`);
}
