import type { FormEvent, ReactNode } from "react";
import type { CategoriaRead, CategoriaCreate, CategoriaUpdate, CategoriaTree } from "../types/Categoria";

interface CategoriaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CategoriaCreate | CategoriaUpdate) => void;
  initialData: CategoriaRead | null;
  categorias: CategoriaTree[];
}

function CategoriaModal({ isOpen, onClose, onSubmit, initialData, categorias }: CategoriaModalProps) {
  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const formData = new FormData(form);
    const parentIdRaw = formData.get("parent_id") as string;

    const payload: CategoriaCreate | CategoriaUpdate = {
      nombre: (formData.get("nombre") as string).trim(),
      descripcion: (formData.get("descripcion") as string).trim() || null,
      parent_id: parentIdRaw ? parseInt(parentIdRaw, 10) : null,
      orden_display: parseInt((formData.get("orden_display") as string) || "0", 10),
    };

    onSubmit(payload);
  };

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

        <form onSubmit={handleSubmit} className="px-5 py-4 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nombre <span className="text-red-500">*</span>
            </label>
            <input
              name="nombre"
              type="text"
              defaultValue={initialData?.nombre || ""}
              placeholder="Ej: Muebles"
              maxLength={100}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Descripcion
            </label>
            <textarea
              name="descripcion"
              defaultValue={initialData?.descripcion || ""}
              placeholder="Descripcion de la categoria"
              rows={2}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Categoria Padre
            </label>
            <select
              name="parent_id"
              defaultValue={initialData?.parent_id?.toString() || ""}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
            >
              <option value="">Ninguna (raiz)</option>
              {buildOptions(categorias)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Orden de Display
            </label>
            <input
              name="orden_display"
              type="number"
              defaultValue={initialData?.orden_display ?? 0}
              min={0}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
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
              {initialData ? "Guardar Cambios" : "Crear Categoria"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CategoriaModal;
