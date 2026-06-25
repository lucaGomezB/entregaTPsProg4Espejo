import { useState, type ReactNode } from "react";
import { useForm } from "@tanstack/react-form";
import type { CategoriaTree } from "../types/Categoria";
import type { ProductoRead } from "../types/Producto";
import type { UnidadMedidaRead } from "../types/UnidadMedida";

interface ProductoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Record<string, unknown>) => void;
  initialData: ProductoRead | null;
  categoriasTree: CategoriaTree[];
  unidadesMedida: UnidadMedidaRead[];
  initialCategoriaIds: number[];
}

function ProductoModal({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  categoriasTree,
  unidadesMedida,
  initialCategoriaIds,
}: ProductoModalProps) {
  const [selectedCategoriaIds, setSelectedCategoriaIds] = useState<number[]>(
    initialCategoriaIds,
  );

  if (!isOpen) return null;

  const buildCategoriaCheckboxes = (
    tree: CategoriaTree[],
    depth: number = 0,
  ): ReactNode[] => {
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
            checked={selectedCategoriaIds.includes(cat.id)}
            onChange={(e) => {
              if (e.target.checked) {
                setSelectedCategoriaIds((prev) => [...prev, cat.id]);
              } else {
                setSelectedCategoriaIds((prev) =>
                  prev.filter((id) => id !== cat.id),
                );
              }
            }}
            className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
          />
          <span className="text-gray-700">
            {prefix}
            {depth > 0 ? "\u2514 " : ""}
            {cat.nombre}
          </span>
        </label>,
      );
      if (cat.subcategorias.length > 0) {
        elements.push(...buildCategoriaCheckboxes(cat.subcategorias, depth + 1));
      }
    }
    return elements;
  };

  const form = useForm({
    defaultValues: {
      nombre: initialData?.nombre ?? "",
      descripcion: initialData?.descripcion ?? "",
      receta: initialData?.receta ?? "",
      precio_base: initialData?.precio_base ?? 0,
      precio_actual: initialData?.precio_actual ?? (null as number | null),
      stock_cantidad: initialData?.stock_cantidad ?? 0,
      tiempo_prep_min: initialData?.tiempo_prep_min ?? 0,
      disponible: initialData?.disponible ?? true,
      es_insumo: initialData?.es_insumo ?? false,
      unidad_medida_id: initialData?.unidad_medida_id ?? (null as number | null),
    },
    onSubmit: ({ value }) => {
      onSubmit({
        ...value,
        precio_actual: value.precio_actual ?? undefined,
        categorias_ids: selectedCategoriaIds,
      });
    },
  });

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

        <form
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
          className="px-5 py-4 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <form.Field name="nombre">
                {(field) => (
                  <>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nombre <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                      placeholder="Ej: Silla de Oficina"
                      maxLength={200}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      required
                    />
                  </>
                )}
              </form.Field>
            </div>

            <div className="sm:col-span-2">
              <form.Field name="descripcion">
                {(field) => (
                  <>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Descripcion
                    </label>
                    <textarea
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                      placeholder="Descripcion del producto"
                      rows={2}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                    />
                  </>
                )}
              </form.Field>
            </div>

            <div className="sm:col-span-2">
              <form.Field name="receta">
                {(field) => (
                  <>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Receta
                    </label>
                    <textarea
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                      placeholder="Instrucciones o receta"
                      rows={2}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                    />
                  </>
                )}
              </form.Field>
            </div>

            <div>
              <form.Field name="precio_base">
                {(field) => (
                  <>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Precio Base
                    </label>
                    <input
                      type="number"
                      value={field.state.value}
                      onChange={(e) => field.handleChange(parseFloat(e.target.value) || 0)}
                      step="0.01"
                      min="0"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </>
                )}
              </form.Field>
            </div>

            <div>
              <form.Field name="precio_actual">
                {(field) => (
                  <>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Precio Actual
                    </label>
                    <input
                      type="number"
                      value={field.state.value ?? ""}
                      onChange={(e) =>
                        field.handleChange(
                          e.target.value ? parseFloat(e.target.value) : null,
                        )
                      }
                      step="0.01"
                      min="0"
                      placeholder="Auto-calculado"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </>
                )}
              </form.Field>
            </div>

            <div>
              <form.Field name="stock_cantidad">
                {(field) => (
                  <>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Stock
                    </label>
                    <input
                      type="number"
                      value={field.state.value}
                      onChange={(e) => field.handleChange(parseInt(e.target.value, 10) || 0)}
                      min="0"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </>
                )}
              </form.Field>
            </div>

            <div>
              <form.Field name="tiempo_prep_min">
                {(field) => (
                  <>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Tiempo Prep (min)
                    </label>
                    <input
                      type="number"
                      value={field.state.value}
                      onChange={(e) => field.handleChange(parseInt(e.target.value, 10) || 0)}
                      min="0"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </>
                )}
              </form.Field>
            </div>

            <div>
              <form.Field name="unidad_medida_id">
                {(field) => (
                  <>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Unidad de Medida
                    </label>
                    <select
                      value={field.state.value ?? ""}
                      onChange={(e) =>
                        field.handleChange(
                          e.target.value ? parseInt(e.target.value, 10) : null,
                        )
                      }
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
                    >
                      <option value="">Ninguna</option>
                      {unidadesMedida.map((um) => (
                        <option key={um.id} value={um.id}>
                          {um.nombre} ({um.simbolo})
                        </option>
                      ))}
                    </select>
                  </>
                )}
              </form.Field>
            </div>

            <div className="flex items-end gap-4 pb-2">
              <form.Field name="disponible">
                {(field) => (
                  <label className="flex items-center gap-2 text-sm cursor-pointer">
                    <input
                      type="checkbox"
                      checked={field.state.value}
                      onChange={(e) => field.handleChange(e.target.checked)}
                      className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                    />
                    <span className="text-gray-700">Disponible</span>
                  </label>
                )}
              </form.Field>
              <form.Field name="es_insumo">
                {(field) => (
                  <label className="flex items-center gap-2 text-sm cursor-pointer">
                    <input
                      type="checkbox"
                      checked={field.state.value}
                      onChange={(e) => field.handleChange(e.target.checked)}
                      className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                    />
                    <span className="text-gray-700">Es Insumo</span>
                  </label>
                )}
              </form.Field>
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
