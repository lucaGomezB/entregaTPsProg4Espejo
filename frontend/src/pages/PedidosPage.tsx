import { useState, useMemo } from "react";
import {
  usePedidosActivos,
  usePedidosHistorial,
  useHistorialPedido,
  useAvanzarPedido,
  useCancelarPedido,
  useDeletePedido,
  useCreatePedido,
} from "../hooks/usePedidos";
import type { PedidoRead, HistorialRead, EstadoPedido, PedidoCreateRequest } from "../types/Pedido";
import { ESTADO_LABELS, ESTADO_COLORS } from "../types/Pedido";
import PedidoModal from "../components/PedidoModal";
import {
  useReactTable,
  getCoreRowModel,
  createColumnHelper,
  flexRender,
} from "@tanstack/react-table";

type SubTab = "activos" | "historial";
const columnHelper = createColumnHelper<PedidoRead>();

const FORMA_PAGO_LABELS: Record<string, string> = {
  EFECTIVO: "Efectivo",
  MERCADOPAGO: "MercadoPago",
  PAGO_LOCAL: "Pago Local",
};

function PedidosPage() {
  const [subTab, setSubTab] = useState<SubTab>("activos");
  const { data: activosData, isLoading: loadingActivos } = usePedidosActivos();
  const { data: historialData, isLoading: loadingHistorial } = usePedidosHistorial();

  const [expandedId, setExpandedId] = useState<number | null>(null);
  const { data: historial } = useHistorialPedido(expandedId);

  const avanzarMutation = useAvanzarPedido();
  const cancelarMutation = useCancelarPedido();
  const deleteMutation = useDeletePedido();
  const createMutation = useCreatePedido();

  const [cancelTarget, setCancelTarget] = useState<PedidoRead | null>(null);
  const [cancelMotivo, setCancelMotivo] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const pedidos =
    subTab === "activos"
      ? activosData?.items ?? []
      : historialData?.items ?? [];
  const isLoading = subTab === "activos" ? loadingActivos : loadingHistorial;

  const columns = useMemo(
    () => [
      columnHelper.accessor("id", { header: "ID", size: 60 }),
      columnHelper.accessor("usuario", {
        header: "Cliente",
        cell: (info) => {
          const u = info.getValue();
          return u ? `${u.nombre} ${u.apellido}` : `ID ${info.row.original.usuario_id}`;
        },
      }),
      columnHelper.accessor("estado_codigo", {
        header: "Estado",
        cell: (info) => {
          const estado = info.getValue() as EstadoPedido;
          return (
            <span className={`text-xs font-medium px-2 py-0.5 rounded ${ESTADO_COLORS[estado]}`}>
              {ESTADO_LABELS[estado]}
            </span>
          );
        },
      }),
      columnHelper.accessor("forma_pago_codigo", {
        header: "Pago",
        cell: (info) => FORMA_PAGO_LABELS[info.getValue()] || info.getValue(),
        size: 120,
      }),
      columnHelper.accessor("total", {
        header: "Total",
        cell: (info) => `$${Number(info.getValue()).toFixed(2)}`,
        size: 100,
      }),
      columnHelper.accessor("created_at", {
        header: "Creado",
        cell: (info) => new Date(info.getValue()).toLocaleString(),
        size: 160,
      }),
      columnHelper.display({
        id: "acciones",
        header: "Acciones",
        size: 260,
        cell: ({ row }) => {
          const p = row.original;
          const isExpanded = expandedId === p.id;
          return (
            <div className="flex gap-1.5 flex-wrap">
              <button
                onClick={() => setExpandedId(isExpanded ? null : p.id)}
                className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 py-1 px-2 rounded"
              >
                {isExpanded ? "Ocultar" : "Detalle"}
              </button>
              {p.estado_codigo !== "ENTREGADO" && p.estado_codigo !== "CANCELADO" && (
                <button
                  onClick={() => avanzarMutation.mutate(p.id)}
                  disabled={avanzarMutation.isPending}
                  className="text-xs bg-indigo-100 hover:bg-indigo-200 text-indigo-700 py-1 px-2 rounded disabled:opacity-50"
                >
                  Avanzar
                </button>
              )}
              {p.estado_codigo !== "ENTREGADO" && p.estado_codigo !== "CANCELADO" && (
                <button
                  onClick={() => { setCancelTarget(p); setCancelMotivo(""); }}
                  className="text-xs bg-amber-100 hover:bg-amber-200 text-amber-700 py-1 px-2 rounded"
                >
                  Cancelar
                </button>
              )}
              <button
                onClick={() => {
                  if (confirm("Eliminar pedido (borrado logico)?")) deleteMutation.mutate(p.id);
                }}
                className="text-xs bg-red-50 hover:bg-red-100 text-red-600 py-1 px-2 rounded"
              >
                Eliminar
              </button>
            </div>
          );
        },
      }),
    ],
    [expandedId, avanzarMutation, deleteMutation]
  );

  const table = useReactTable({
    data: pedidos,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const handleCreate = (data: PedidoCreateRequest) => {
    setError(null);
    createMutation.mutate(data, {
      onSuccess: () => setIsCreateModalOpen(false),
      onError: (err) => setError(err.message),
    });
  };

  const handleCancelConfirm = () => {
    if (!cancelTarget || !cancelMotivo.trim()) return;
    setError(null);
    cancelarMutation.mutate(
      { id: cancelTarget.id, motivo: cancelMotivo.trim() },
      {
        onSuccess: () => setCancelTarget(null),
        onError: (err) => setError(err.message),
      }
    );
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Pedidos</h2>
          <p className="text-sm text-gray-500 mt-0.5">{pedidos.length} registros</p>
        </div>
        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer shadow-sm"
        >
          + Nuevo Pedido
        </button>
      </div>

      <div className="flex gap-1 bg-gray-100 rounded-lg p-1 mb-6 w-fit">
        <button
          onClick={() => setSubTab("activos")}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer ${
            subTab === "activos" ? "bg-white text-indigo-700 shadow-sm" : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Activos
        </button>
        <button
          onClick={() => setSubTab("historial")}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer ${
            subTab === "historial" ? "bg-white text-indigo-700 shadow-sm" : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Historial
        </button>
      </div>

      {error && (
        <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm flex justify-between">
          <span>{error}</span>
          <button onClick={() => setError(null)} className="text-red-500 font-bold">&times;</button>
        </div>
      )}

      {isLoading ? (
        <div className="text-center py-16 text-gray-400">Cargando pedidos...</div>
      ) : pedidos.length === 0 ? (
        <div className="text-center py-16 text-gray-400 bg-white rounded-lg border">
          No hay pedidos {subTab === "activos" ? "activos" : "en historial"}.
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b">
                {table.getHeaderGroups().map((hg) => (
                  <tr key={hg.id}>
                    {hg.headers.map((h) => (
                      <th
                        key={h.id}
                        className="text-left px-4 py-3 font-medium text-gray-600"
                        style={{ width: h.getSize() !== 150 ? h.getSize() : undefined }}
                      >
                        {flexRender(h.column.columnDef.header, h.getContext())}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody className="divide-y divide-gray-100">
                {table.getRowModel().rows.map((row) => (
                  <ExpandableRow
                    key={row.id}
                    row={row}
                    isExpanded={expandedId === row.original.id}
                    historial={expandedId === row.original.id ? historial : null}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Create modal */}
      <PedidoModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreate}
      />

      {/* Cancel confirmation modal */}
      {cancelTarget && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4">
            <div className="px-5 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-800">Cancelar Pedido #{cancelTarget.id}</h2>
            </div>
            <div className="px-5 py-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Motivo <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={cancelMotivo}
                  onChange={(e) => setCancelMotivo(e.target.value)}
                  placeholder="Motivo de la cancelacion"
                  rows={3}
                  maxLength={500}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setCancelTarget(null)}
                  className="flex-1 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 py-2.5 rounded-lg transition-colors cursor-pointer"
                >
                  Volver
                </button>
                <button
                  onClick={handleCancelConfirm}
                  disabled={!cancelMotivo.trim() || cancelarMutation.isPending}
                  className="flex-1 text-sm bg-red-600 hover:bg-red-700 text-white py-2.5 rounded-lg transition-colors cursor-pointer font-medium disabled:opacity-50"
                >
                  Confirmar Cancelacion
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Expandable detail row ─── */
function ExpandableRow({
  row,
  isExpanded,
  historial,
}: {
  row: ReturnType<typeof useReactTable<PedidoRead>>["getRowModel"]["rows"][number];
  isExpanded: boolean;
  historial: HistorialRead[] | null | undefined;
}) {
  const p = row.original;
  return (
    <>
      <tr className="hover:bg-gray-50">
        {row.getVisibleCells().map((cell) => (
          <td key={cell.id} className="px-4 py-3 text-gray-700">
            {flexRender(cell.column.columnDef.cell, cell.getContext())}
          </td>
        ))}
      </tr>
      {isExpanded && (
        <tr>
          <td colSpan={row.getVisibleCells().length} className="bg-gray-50 px-6 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Order metadata */}
              <div>
                <h4 className="text-sm font-semibold text-gray-800 mb-2">Detalle del Pedido</h4>
                <dl className="text-xs text-gray-600 space-y-1">
                  <div className="flex gap-2">
                    <dt className="font-medium w-28">Subtotal:</dt>
                    <dd>${Number(p.subtotal).toFixed(2)}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="font-medium w-28">Descuento:</dt>
                    <dd>${Number(p.descuento).toFixed(2)}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="font-medium w-28">Costo envio:</dt>
                    <dd>${Number(p.costo_envio).toFixed(2)}</dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="font-medium w-28">Total:</dt>
                    <dd className="font-semibold">${Number(p.total).toFixed(2)}</dd>
                  </div>
                  {p.notas && (
                    <div className="flex gap-2">
                      <dt className="font-medium w-28">Notas:</dt>
                      <dd>{p.notas}</dd>
                    </div>
                  )}
                  {p.direccion_snapshot && (
                    <div className="flex gap-2">
                      <dt className="font-medium w-28">Direccion:</dt>
                      <dd>
                        {p.direccion_snapshot.linea1}
                        {p.direccion_snapshot.linea2 ? `, ${p.direccion_snapshot.linea2}` : ""}
                        {p.direccion_snapshot.ciudad ? ` - ${p.direccion_snapshot.ciudad}` : ""}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              {/* Detail lines */}
              <div>
                <h4 className="text-sm font-semibold text-gray-800 mb-2">Productos ({p.detalles?.length ?? 0})</h4>
                {p.detalles && p.detalles.length > 0 ? (
                  <table className="w-full text-xs">
                    <thead className="border-b">
                      <tr className="text-gray-500">
                        <th className="text-left py-1 pr-2">Producto</th>
                        <th className="text-right py-1 px-2">Cant</th>
                        <th className="text-right py-1 px-2">Precio</th>
                        <th className="text-right py-1 pl-2">Subtotal</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {p.detalles.map((d) => (
                        <tr key={d.producto_id} className="text-gray-700">
                          <td className="py-1 pr-2">{d.nombre_snapshot}</td>
                          <td className="text-right py-1 px-2">{d.cantidad}</td>
                          <td className="text-right py-1 px-2">${Number(d.precio_snapshot).toFixed(2)}</td>
                          <td className="text-right py-1 pl-2">${Number(d.subtotal_snap).toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <p className="text-xs text-gray-400">Sin productos</p>
                )}
              </div>
            </div>

            {/* History timeline */}
            {historial && historial.length > 0 && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <h4 className="text-sm font-semibold text-gray-800 mb-2">Historial de Estados</h4>
                <div className="space-y-1.5">
                  {historial.map((h) => (
                    <div key={h.id} className="flex items-center gap-3 text-xs text-gray-600">
                      <span className="text-gray-400 w-36">{new Date(h.created_at).toLocaleString()}</span>
                      <span className="font-medium min-w-[90px]">
                        {h.estado_desde ? `${h.estado_desde}` : "CREACION"} &rarr; {h.estado_hacia}
                      </span>
                      {h.motivo && <span className="text-gray-400">Motivo: {h.motivo}</span>}
                      {h.es_sistema && (
                        <span className="text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">Sistema</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
            {historial && historial.length === 0 && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-xs text-gray-400">Sin historial de estados</p>
              </div>
            )}
          </td>
        </tr>
      )}
    </>
  );
}

export default PedidosPage;
