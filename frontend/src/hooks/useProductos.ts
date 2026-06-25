import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as productosApi from "../api/productos";
import type { ProductoCreate, ProductoUpdate } from "../types/Producto";

export function useProductos() {
  return useQuery({
    queryKey: ["productos"],
    queryFn: () => productosApi.getProductos(),
  });
}

export function useProductoCategorias(productoId: number) {
  return useQuery({
    queryKey: ["productoCategorias", productoId],
    queryFn: () => productosApi.getProductoCategorias(productoId),
  });
}

export function useCreateProducto() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: ProductoCreate) => productosApi.createProducto(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["productos"] });
    },
  });
}

export function useUpdateProducto() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: ProductoUpdate }) =>
      productosApi.updateProducto(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["productos"] });
    },
  });
}

export function useDeleteProducto() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => productosApi.deleteProducto(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["productos"] });
    },
  });
}
