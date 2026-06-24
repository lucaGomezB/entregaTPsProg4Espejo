import { useState, useEffect } from "react";
import type { FormEvent } from "react";
import type { Producto, ProductoFormData } from "../types/Producto";
import type { Categoria } from "../types/Categoria";

interface ProductoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: ProductoFormData, categoriasSeleccionadas: number[]) => void;
  initialData?: Producto;
  categoriasDisponibles: Categoria[];
  categoriasSeleccionadasIniciales: number[];
}

function ProductoModal({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  categoriasDisponibles,
  categoriasSeleccionadasIniciales,
}: ProductoModalProps) {
  const [nombre, setNombre] = useState("");
  const [categoria, setCategoria] = useState("");
  const [precio, setPrecio] = useState("");
  const [stock, setStock] = useState("");
  const [stockMinimo, setStockMinimo] = useState("");
  const [activo, setActivo] = useState(true);
  const [selectedCategoriaIds, setSelectedCategoriaIds] = useState<Set<number>>(
    new Set()
  );

  useEffect(() => {
    if (initialData) {
      setNombre(initialData.nombre);
      setCategoria(initialData.categoria);
      setPrecio(String(initialData.precio));
      setStock(String(initialData.stock));
      setStockMinimo(String(initialData.stock_minimo));
      setActivo(initialData.activo);
      setSelectedCategoriaIds(new Set(categoriasSeleccionadasIniciales));
    } else {
      setNombre("");
      setCategoria("");
      setPrecio("");
      setStock("");
      setStockMinimo("");
      setActivo(true);
      setSelectedCategoriaIds(new Set());
    }
  }, [initialData, isOpen, categoriasSeleccionadasIniciales]);

  const toggleCategoria = (id: number) => {
    setSelectedCategoriaIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(
      {
        nombre,
        categoria,
        precio: parseFloat(precio),
        stock: parseInt(stock, 10),
        stock_minimo: parseInt(stockMinimo, 10),
        activo,
      },
      Array.from(selectedCategoriaIds)
    );
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800">
            {initialData ? "Editar Producto" : "Nuevo Producto"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-xl leading-none cursor-pointer"
          >
            &times;
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nombre
            </label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ej: Silla de Oficina"
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Codigo de Categoria
            </label>
            <input
              type="text"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              placeholder="Ej: MUE-01"
              pattern="^[A-Z]{3}-\d{2}$"
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Precio
              </label>
              <input
                type="number"
                value={precio}
                onChange={(e) => setPrecio(e.target.value)}
                placeholder="150.50"
                step="0.01"
                min="0.01"
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Stock
              </label>
              <input
                type="number"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                placeholder="20"
                min="0"
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Stock Minimo
            </label>
            <input
              type="number"
              value={stockMinimo}
              onChange={(e) => setStockMinimo(e.target.value)}
              placeholder="5"
              min="0"
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Categorias Relacionadas
            </label>
            {categoriasDisponibles.length === 0 ? (
              <p className="text-sm text-gray-500">No hay categorias disponibles. Crea una categoria primero.</p>
            ) : (
              <div className="max-h-32 overflow-y-auto border border-gray-200 rounded p-2 space-y-1">
                {categoriasDisponibles.map((cat) => (
                  <label
                    key={cat.id}
                    className="flex items-center gap-2 text-sm cursor-pointer hover:bg-gray-50 px-1 py-0.5 rounded"
                  >
                    <input
                      type="checkbox"
                      checked={selectedCategoriaIds.has(cat.id)}
                      onChange={() => toggleCategoria(cat.id)}
                      className="w-4 h-4"
                    />
                    <span className="text-gray-500 text-xs">{cat.codigo}</span>
                    <span className="text-gray-700">{cat.descripcion}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="producto-activo"
              checked={activo}
              onChange={(e) => setActivo(e.target.checked)}
              className="w-4 h-4"
            />
            <label htmlFor="producto-activo" className="text-sm font-medium text-gray-700">
              Activo
            </label>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 rounded transition-colors cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 text-sm bg-blue-600 hover:bg-blue-700 text-white py-2 rounded transition-colors cursor-pointer"
            >
              {initialData ? "Guardar Cambios" : "Crear"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProductoModal;
