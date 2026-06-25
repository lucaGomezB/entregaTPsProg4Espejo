import { api } from "./client";
import type {
  CategoriaCreate,
  CategoriaRead,
  CategoriaTree,
  CategoriaUpdate,
} from "../types/Categoria";
import type { PaginatedResponse } from "../types/PaginatedResponse";

const BASE = "/categorias";

export function getCategorias(
  skip = 0,
  limit = 1000,
): Promise<PaginatedResponse<CategoriaRead>> {
  return api.get<PaginatedResponse<CategoriaRead>>(
    `${BASE}?skip=${skip}&limit=${limit}`,
  );
}

export function getCategoriasTree(): Promise<CategoriaTree[]> {
  return api.get<CategoriaTree[]>(`${BASE}/tree`);
}

export function createCategoria(
  data: CategoriaCreate,
): Promise<CategoriaRead> {
  return api.post<CategoriaRead>(BASE, data);
}

export function updateCategoria(
  id: number,
  data: CategoriaUpdate,
): Promise<CategoriaRead> {
  return api.patch<CategoriaRead>(`${BASE}/${id}`, data);
}

export function deleteCategoria(id: number): Promise<void> {
  return api.delete<void>(`${BASE}/${id}`);
}
