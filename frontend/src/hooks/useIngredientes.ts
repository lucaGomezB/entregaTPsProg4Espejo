import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as ingredientesApi from "../api/ingredientes";
import type { IngredienteCreate, IngredienteUpdate } from "../types/Ingrediente";

export function useIngredientes() {
  return useQuery({
    queryKey: ["ingredientes"],
    queryFn: () => ingredientesApi.getIngredientes(),
  });
}

export function useCreateIngrediente() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: IngredienteCreate) =>
      ingredientesApi.createIngrediente(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["ingredientes"] });
    },
  });
}

export function useUpdateIngrediente() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: IngredienteUpdate }) =>
      ingredientesApi.updateIngrediente(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["ingredientes"] });
    },
  });
}

export function useDeleteIngrediente() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => ingredientesApi.deleteIngrediente(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["ingredientes"] });
    },
  });
}
