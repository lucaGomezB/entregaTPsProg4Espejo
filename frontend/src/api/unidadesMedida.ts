import { api } from "./client";
import type {
  UnidadMedidaCreate,
  UnidadMedidaRead,
  UnidadMedidaUpdate,
} from "../types/UnidadMedida";

const BASE = "/unidades-medida";

export function getUnidadesMedida(): Promise<UnidadMedidaRead[]> {
  return api.get<UnidadMedidaRead[]>(BASE);
}

export function createUnidadMedida(
  data: UnidadMedidaCreate,
): Promise<UnidadMedidaRead> {
  return api.post<UnidadMedidaRead>(BASE, data);
}

export function updateUnidadMedida(
  id: number,
  data: UnidadMedidaUpdate,
): Promise<UnidadMedidaRead> {
  return api.patch<UnidadMedidaRead>(`${BASE}/${id}`, data);
}

export function deleteUnidadMedida(id: number): Promise<void> {
  return api.delete<void>(`${BASE}/${id}`);
}
