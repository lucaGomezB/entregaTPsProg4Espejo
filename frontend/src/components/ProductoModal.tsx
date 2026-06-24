import type { FormEvent, ReactNode } from "react";
import type { CategoriaRead, CategoriaTree } from "../types/Categoria";
import type { ProductoRead, ProductoCreate, ProductoUpdate } from "../types/Producto";
import type { UnidadMedidaRead } from "../types/UnidadMedida";

interface ProductoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: ProductoCreate | ProductoUpdate) => void;
  initialData: ProductoRead | null;
  categorias: CategoriaRead[];
  categoriasTree: CategoriaTree[];
  unidadesMedida: UnidadMedidaRead[];
  initialCategoriaIds: number[];
}

function ProductoModal({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  categorias,
  categoriasTree,
  unidadesMedida,
  initialCategoriaIds,
}: ProductoModalProps) {
  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const formData = new FormData(form);

    const selectedCategoriaIds: number[] = [];
    for (const cat of categorias) {
      if (formData.get(`cat_${cat.id}`) === "on") {
        selectedCategoriaIds.push(cat.id);
      }
    }

    const unidadMedidaRaw = formData.get("unidad_medida_id") as string;

    const payload: ProductoCreate | ProductoUpdate = {
      nombre: (formData.get("nombre") as string).trim(),
      descripcion: (formData.get("descripcion") as string).trim() || null,
      receta: (formData.get("receta") as string).trim() || null,
      precio_base: parseFloat((formData.get("precio_base") as string) || "0"),
      precio_actual: formData.get("precio_actual")
        ? parseFloat(formData.get("precio_actual") as string)
        : null,
      stock_cantidad: parseInt((formData.get("stock_cantidad") as string) || "0", 10),
      tiempo_prep_min: parseInt((formData.get("tiempo_prep_min") as string) || "0", 10),
      disponible: formData.get("disponible") === "on",
      es_insumo: formData.get("es_insumo") === "on",
      categorias_ids: selectedCategoriaIds,
      unidad_medida_id: unidadMedidaRaw ? parseInt(unidadMedidaRaw, 10) : null,
    };

    onSubmit(payload);
  };

  const buildCategoriaCheckboxes = (tree: CategoriaTree[], depth: number = 0): ReactNode[] => {
    const elements: ReactNode[] = [];
    for (const cat of tree) {
      const prefix = "\u00A0\u00A0\u00A0\u00A0".repeat(depth);
      elements.push(
        <label
          key={cat.id}
          className="flex items-center gap-2 text-sm py-1 px-1 rounded hover:bg-gray-50 cursor-pointer"
        >
          <input
            type="checkbox"
            name={`cat_${cat.id}`}
            defaultChecked={initialCategoriaIds.includes(cat.id)}
            className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
          />
          <span className="text-gray-700">
            {prefix}{depth > 0 ? "\u2514 " : ""}{cat.nombre}
          </span>
        </label>
      );
      if (cat.subcategorias.length > 0) {
        elements.push(...buildCategoriaCheckboxes(cat.subcategorias, depth + 1));
      }
    }
    return elements;
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 sticky top-0 bg-white z-10">
          <h2 className="text-lg font-semibold text-gray-800">
            {initialData ? "Editar Producto" : "Nuevo Producto"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl leading-none cursor-pointer"
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-5 py-4 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nombre <span className="text-red-500">*</span>
              </label>
              <input
                name="nombre"
                type="text"
                defaultValue={initialData?.nombre || ""}
                placeholder="Ej: Silla de Oficina"
                maxLength={200}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                required
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Descripcion
              </label>
              <textarea
                name="descripcion"
                defaultValue={initialData?.descripcion || ""}
                placeholder="Descripcion del producto"
                rows={2}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Receta
              </label>
              <textarea
                name="receta"
                defaultValue={initialData?.receta || ""}
                placeholder="Instrucciones o receta"
                rows={2}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Precio Base
              </label>
              <input
                name="precio_base"
                type="number"
                defaultValue={initialData?.precio_base ?? 0}
                step="0.01"
                min="0"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Precio Actual
              </label>
              <input
                name="precio_actual"
                type="number"
                defaultValue={initialData?.precio_actual ?? ""}
                step="0.01"
                min="0"
                placeholder="Auto-calculado"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Stock
              </label>
              <input
                name="stock_cantidad"
                type="number"
                defaultValue={initialData?.stock_cantidad ?? 0}
                min="0"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tiempo Prep (min)
              </label>
              <input
                name="tiempo_prep_min"
                type="number"
                defaultValue={initialData?.tiempo_prep_min ?? 0}
                min="0"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Unidad de Medida
              </label>
              <select
                name="unidad_medida_id"
                defaultValue={initialData?.unidad_medida_id?.toString() || ""}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
              >
                <option value="">Ninguna</option>
                {unidadesMedida.map((um) => (
                  <option key={um.id} value={um.id}>
                    {um.nombre} ({um.simbolo})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-end gap-4 pb-2">
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  name="disponible"
                  defaultChecked={initialData?.disponible ?? true}
                  className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                />
                <span className="text-gray-700">Disponible</span>
              </label>
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  name="es_insumo"
                  defaultChecked={initialData?.es_insumo ?? false}
                  className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                />
                <span className="text-gray-700">Es Insumo</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Categorias <span className="text-red-500">*</span>
            </label>
            <div className="max-h-48 overflow-y-auto border border-gray-200 rounded-lg p-3 space-y-0.5 bg-gray-50">
              {categoriasTree.length === 0 ? (
                <p className="text-sm text-gray-400">No hay categorias disponibles.</p>
              ) : (
                buildCategoriaCheckboxes(categoriasTree)
              )}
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
              className="flex-1 text-sm bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-lg transition-colors cursor-pointer font-medium"
            >
              {initialData ? "Guardar Cambios" : "Crear Producto"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProductoModal;
