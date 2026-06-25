import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as unidadesApi from "../api/unidadesMedida";
import type {
  UnidadMedidaCreate,
  UnidadMedidaUpdate,
} from "../types/UnidadMedida";

export function useUnidadesMedida() {
  return useQuery({
    queryKey: ["unidadesMedida"],
    queryFn: () => unidadesApi.getUnidadesMedida(),
  });
}

export function useCreateUnidadMedida() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: UnidadMedidaCreate) =>
      unidadesApi.createUnidadMedida(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["unidadesMedida"] });
    },
  });
}

export function useUpdateUnidadMedida() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UnidadMedidaUpdate }) =>
      unidadesApi.updateUnidadMedida(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["unidadesMedida"] });
    },
  });
}

export function useDeleteUnidadMedida() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => unidadesApi.deleteUnidadMedida(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["unidadesMedida"] });
    },
  });
}
