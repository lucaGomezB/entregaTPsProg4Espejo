import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as categoriasApi from "../api/categorias";
import type { CategoriaCreate, CategoriaUpdate } from "../types/Categoria";

export function useCategorias() {
  return useQuery({
    queryKey: ["categorias"],
    queryFn: () => categoriasApi.getCategorias(),
  });
}

export function useCategoriasTree() {
  return useQuery({
    queryKey: ["categoriasTree"],
    queryFn: () => categoriasApi.getCategoriasTree(),
  });
}

export function useCreateCategoria() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: CategoriaCreate) => categoriasApi.createCategoria(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["categorias"] });
      qc.invalidateQueries({ queryKey: ["categoriasTree"] });
    },
  });
}

export function useUpdateCategoria() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: CategoriaUpdate }) =>
      categoriasApi.updateCategoria(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["categorias"] });
      qc.invalidateQueries({ queryKey: ["categoriasTree"] });
    },
  });
}

export function useDeleteCategoria() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => categoriasApi.deleteCategoria(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["categorias"] });
      qc.invalidateQueries({ queryKey: ["categoriasTree"] });
    },
  });
}
