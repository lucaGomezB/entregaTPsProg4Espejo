import { api } from "./client";
import type {
  ProductoCreate,
  ProductoCategoriaRead,
  ProductoRead,
  ProductoUpdate,
} from "../types/Producto";
import type { PaginatedResponse } from "../types/PaginatedResponse";

const BASE = "/productos";

export function getProductos(
  skip = 0,
  limit = 1000,
): Promise<PaginatedResponse<ProductoRead>> {
  return api.get<PaginatedResponse<ProductoRead>>(
    `${BASE}?skip=${skip}&limit=${limit}`,
  );
}

export function getProductoCategorias(
  productoId: number,
): Promise<ProductoCategoriaRead[]> {
  return api.get<ProductoCategoriaRead[]>(`${BASE}/${productoId}/categorias`);
}

export function createProducto(
  data: ProductoCreate,
): Promise<ProductoRead> {
  return api.post<ProductoRead>(BASE, data);
}

export function updateProducto(
  id: number,
  data: ProductoUpdate,
): Promise<ProductoRead> {
  return api.patch<ProductoRead>(`${BASE}/${id}`, data);
}

export function deleteProducto(id: number): Promise<void> {
  return api.delete<void>(`${BASE}/${id}`);
}
