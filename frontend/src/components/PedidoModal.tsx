import { useState, type FormEvent, type KeyboardEvent } from "react";
import { useProductos } from "../hooks/useProductos";
import type { PedidoCreateRequest, ItemPedidoRequest } from "../types/Pedido";

interface PedidoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: PedidoCreateRequest) => void;
}

interface LineItem {
  producto_id: number;
  cantidad: number;
  nombre_snapshot: string;
  precio_snapshot: number;
}

const FORMAS_PAGO = [
  { value: "EFECTIVO", label: "Efectivo" },
  { value: "MERCADOPAGO", label: "MercadoPago" },
  { value: "PAGO_LOCAL", label: "Pago Local" },
];

function PedidoModal({ isOpen, onClose, onSubmit }: PedidoModalProps) {
  const { data: prodData, isLoading: loadingProducts } = useProductos();
  const productos = prodData?.items ?? [];

  const [lines, setLines] = useState<LineItem[]>([]);
  const [formaPago, setFormaPago] = useState("EFECTIVO");
  const [costoEnvio, setCostoEnvio] = useState(50);
  const [notas, setNotas] = useState("");
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);
  const [selectedCantidad, setSelectedCantidad] = useState(1);

  if (!isOpen) return null;

  const subtotal = lines.reduce((sum, l) => sum + l.precio_snapshot * l.cantidad, 0);
  const descuento = 0;
  const total = subtotal - descuento + costoEnvio;

  const addLine = () => {
    if (!selectedProductId || selectedCantidad < 1) return;
    const prod = productos.find((p) => p.id === selectedProductId);
    if (!prod) return;
    const precio = Number(prod.precio_actual);
    setLines((prev) => {
      const exists = prev.find((l) => l.producto_id === prod.id);
      if (exists) {
        return prev.map((l) =>
          l.producto_id === prod.id
            ? { ...l, cantidad: l.cantidad + selectedCantidad }
            : l
        );
      }
      return [
        ...prev,
        {
          producto_id: prod.id,
          cantidad: selectedCantidad,
          nombre_snapshot: prod.nombre,
          precio_snapshot: precio,
        },
      ];
    });
    setSelectedProductId(null);
    setSelectedCantidad(1);
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Enter" && selectedProductId) {
      e.preventDefault();
      addLine();
    }
  };

  const removeLine = (productoId: number) => {
    setLines((prev) => prev.filter((l) => l.producto_id !== productoId));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (lines.length === 0) return;

    const detalles: ItemPedidoRequest[] = lines.map((l) => ({
      producto_id: l.producto_id,
      cantidad: l.cantidad,
      nombre_snapshot: l.nombre_snapshot,
      precio_snapshot: l.precio_snapshot,
    }));

    onSubmit({
      forma_pago_codigo: formaPago,
      subtotal,
      descuento,
      costo_envio: costoEnvio,
      notas: notas.trim() || null,
      detalles,
    });
  };

  const pickupOnly = formaPago === "EFECTIVO" || formaPago === "PAGO_LOCAL";
  const availableProducts = productos.filter(
    (p) => p.disponible && p.stock_cantidad > 0 && !lines.find((l) => l.producto_id === p.id)
  );

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 sticky top-0 bg-white z-10">
          <h2 className="text-lg font-semibold text-gray-800">Nuevo Pedido</h2>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl leading-none cursor-pointer"
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-5 py-4 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Forma de Pago
              </label>
              <select
                value={formaPago}
                onChange={(e) => {
                  setFormaPago(e.target.value);
                  if (e.target.value === "EFECTIVO" || e.target.value === "PAGO_LOCAL") {
                    setCostoEnvio(0);
                  }
                }}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
              >
                {FORMAS_PAGO.map((fp) => (
                  <option key={fp.value} value={fp.value}>{fp.label}</option>
                ))}
              </select>
              {pickupOnly && (
                <p className="text-xs text-amber-600 mt-1">Retiro en local — sin costo de envio</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Costo Envio ($)
              </label>
              <input
                type="number"
                value={costoEnvio}
                onChange={(e) => setCostoEnvio(Math.max(0, Number(e.target.value)))}
                min={0}
                step={0.01}
                disabled={pickupOnly}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-gray-100"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Notas</label>
            <textarea
              value={notas}
              onChange={(e) => setNotas(e.target.value)}
              placeholder="Notas del pedido"
              rows={2}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
            />
          </div>

          {/* Product selector */}
          <div className="bg-indigo-50 rounded-lg p-4 border border-indigo-100">
            <label className="block text-sm font-semibold text-indigo-800 mb-2">
              Agregar Productos al Pedido
            </label>
            {loadingProducts ? (
              <p className="text-sm text-gray-400">Cargando productos...</p>
            ) : availableProducts.length === 0 ? (
              <p className="text-sm text-amber-600">
                {productos.length === 0
                  ? "No hay productos en el catalogo. Crea productos primero desde la pagina Productos."
                  : "Todos los productos ya fueron agregados o no tienen stock disponible."}
              </p>
            ) : (
              <div className="flex gap-2" onKeyDown={handleKeyDown}>
                <select
                  value={selectedProductId ?? ""}
                  onChange={(e) => setSelectedProductId(e.target.value ? Number(e.target.value) : null)}
                  className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                >
                  <option value="">Seleccionar producto...</option>
                  {availableProducts.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.nombre} — ${Number(p.precio_actual).toFixed(2)} (stock: {p.stock_cantidad})
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  value={selectedCantidad}
                  onChange={(e) => setSelectedCantidad(Math.max(1, Number(e.target.value)))}
                  onKeyDown={handleKeyDown}
                  min={1}
                  placeholder="Cant"
                  className="w-20 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="button"
                  onClick={addLine}
                  disabled={!selectedProductId}
                  className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
                >
                  Agregar
                </button>
              </div>
            )}
          </div>

          {/* Lines table */}
          {lines.length > 0 && (
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="text-left px-3 py-2 font-medium text-gray-600">Producto</th>
                    <th className="text-right px-3 py-2 font-medium text-gray-600 w-20">Cant</th>
                    <th className="text-right px-3 py-2 font-medium text-gray-600 w-28">Precio</th>
                    <th className="text-right px-3 py-2 font-medium text-gray-600 w-28">Subtotal</th>
                    <th className="w-10"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {lines.map((l) => (
                    <tr key={l.producto_id} className="text-gray-700">
                      <td className="px-3 py-2">{l.nombre_snapshot}</td>
                      <td className="text-right px-3 py-2">{l.cantidad}</td>
                       <td className="text-right px-3 py-2">${Number(l.precio_snapshot).toFixed(2)}</td>
                      <td className="text-right px-3 py-2 font-medium">
                        ${(Number(l.precio_snapshot) * l.cantidad).toFixed(2)}
                      </td>
                      <td className="px-1 py-2">
                        <button
                          type="button"
                          onClick={() => removeLine(l.producto_id)}
                          className="text-red-500 hover:text-red-700 text-lg leading-none cursor-pointer"
                        >
                          &times;
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Totals */}
          <div className="bg-gray-50 rounded-lg p-4 space-y-1 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Descuento</span>
              <span>${descuento.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Costo Envio</span>
              <span>${costoEnvio.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-semibold text-gray-900 border-t border-gray-200 pt-1 mt-1">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 py-2.5 rounded-lg transition-colors cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={lines.length === 0}
              className="flex-1 text-sm bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 text-white py-2.5 rounded-lg transition-colors cursor-pointer font-medium"
            >
              {lines.length === 0 ? "Agrega productos para continuar" : `Crear Pedido (${lines.length} productos)`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PedidoModal;
