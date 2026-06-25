import { api } from "./client";
import type {
  IngredienteCreate,
  IngredienteRead,
  IngredienteUpdate,
} from "../types/Ingrediente";
import type { PaginatedResponse } from "../types/PaginatedResponse";

const BASE = "/ingredientes";

export function getIngredientes(
  skip = 0,
  limit = 1000,
): Promise<PaginatedResponse<IngredienteRead>> {
  return api.get<PaginatedResponse<IngredienteRead>>(
    `${BASE}?skip=${skip}&limit=${limit}`,
  );
}

export function createIngrediente(
  data: IngredienteCreate,
): Promise<IngredienteRead> {
  return api.post<IngredienteRead>(BASE, data);
}

export function updateIngrediente(
  id: number,
  data: IngredienteUpdate,
): Promise<IngredienteRead> {
  return api.patch<IngredienteRead>(`${BASE}/${id}`, data);
}

export function deleteIngrediente(id: number): Promise<void> {
  return api.delete<void>(`${BASE}/${id}`);
}
