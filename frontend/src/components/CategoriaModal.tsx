import type { ReactNode } from "react";
import { useForm } from "@tanstack/react-form";
import type { CategoriaRead, CategoriaTree } from "../types/Categoria";

interface CategoriaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { nombre: string; descripcion: string | null; parent_id: number | null; orden_display: number }) => void;
  initialData: CategoriaRead | null;
  categorias: CategoriaTree[];
}

function CategoriaModal({ isOpen, onClose, onSubmit, initialData, categorias }: CategoriaModalProps) {
  if (!isOpen) return null;

  const buildOptions = (tree: CategoriaTree[], depth: number = 0): ReactNode[] => {
    const options: ReactNode[] = [];
    for (const cat of tree) {
      const prefix = "\u00A0\u00A0".repeat(depth);
      options.push(
        <option key={cat.id} value={cat.id}>
          {prefix}{depth > 0 ? "\u2514 " : ""}{cat.nombre}
        </option>
      );
      if (cat.subcategorias.length > 0) {
        options.push(...buildOptions(cat.subcategorias, depth + 1));
      }
    }
    return options;
  };

  const form = useForm({
    defaultValues: {
      nombre: initialData?.nombre ?? "",
      descripcion: initialData?.descripcion ?? "",
      parent_id: initialData?.parent_id ?? null as number | null,
      orden_display: initialData?.orden_display ?? 0,
    },
    onSubmit: ({ value }) => {
      onSubmit({
        nombre: value.nombre.trim(),
        descripcion: value.descripcion.trim() || null,
        parent_id: value.parent_id,
        orden_display: value.orden_display,
      });
    },
  });

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800">
            {initialData ? "Editar Categoria" : "Nueva Categoria"}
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
          <form.Field name="nombre">
            {(field) => (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nombre <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder="Ej: Muebles"
                  maxLength={100}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  required
                />
              </div>
            )}
          </form.Field>

          <form.Field name="descripcion">
            {(field) => (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Descripcion
                </label>
                <textarea
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder="Descripcion de la categoria"
                  rows={2}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                />
              </div>
            )}
          </form.Field>

          <form.Field name="parent_id">
            {(field) => (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Categoria Padre
                </label>
                <select
                  value={field.state.value ?? ""}
                  onChange={(e) =>
                    field.handleChange(
                      e.target.value ? parseInt(e.target.value, 10) : null
                    )
                  }
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
                >
                  <option value="">Ninguna (raiz)</option>
                  {buildOptions(categorias)}
                </select>
              </div>
            )}
          </form.Field>

          <form.Field name="orden_display">
            {(field) => (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Orden de Display
                </label>
                <input
                  type="number"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(parseInt(e.target.value, 10) || 0)}
                  min={0}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
            )}
          </form.Field>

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
              {initialData ? "Guardar Cambios" : "Crear Categoria"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CategoriaModal;
