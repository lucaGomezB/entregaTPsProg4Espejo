import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as pedidosApi from "../api/pedidos";

export function usePedidosActivos() {
  return useQuery({
    queryKey: ["pedidos", "activos"],
    queryFn: () => pedidosApi.getPedidosActivos(),
  });
}

export function usePedidosHistorial() {
  return useQuery({
    queryKey: ["pedidos", "historial"],
    queryFn: () => pedidosApi.getPedidosHistorial(),
  });
}

export function usePedidoById(id: number | null) {
  return useQuery({
    queryKey: ["pedidos", id],
    queryFn: () => pedidosApi.getPedidoById(id!),
    enabled: id !== null,
  });
}

export function useHistorialPedido(id: number | null) {
  return useQuery({
    queryKey: ["pedidos", id, "historial"],
    queryFn: () => pedidosApi.getHistorialPedido(id!),
    enabled: id !== null,
  });
}

export function useAvanzarPedido() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: pedidosApi.avanzarPedido,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["pedidos"] });
    },
  });
}

export function useCancelarPedido() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, motivo }: { id: number; motivo: string }) =>
      pedidosApi.cancelarPedido(id, motivo),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["pedidos"] });
    },
  });
}

export function useCreatePedido() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: pedidosApi.createPedido,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["pedidos"] });
    },
  });
}

export function useDeletePedido() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: pedidosApi.deletePedido,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["pedidos"] });
    },
  });
}
