import type { FormEvent } from "react";
import type { IngredienteRead, IngredienteCreate, IngredienteUpdate } from "../types/Ingrediente";
import type { UnidadMedidaRead } from "../types/UnidadMedida";

interface IngredienteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: IngredienteCreate | IngredienteUpdate) => void;
  initialData: IngredienteRead | null;
  unidadesMedida: UnidadMedidaRead[];
}

function IngredienteModal({ isOpen, onClose, onSubmit, initialData, unidadesMedida }: IngredienteModalProps) {
  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const formData = new FormData(form);
    const unidadRaw = formData.get("unidad_medida_id") as string;

    const payload: IngredienteCreate | IngredienteUpdate = {
      nombre: (formData.get("nombre") as string).trim(),
      descripcion: (formData.get("descripcion") as string).trim() || null,
      es_alergeno: formData.get("es_alergeno") === "on",
      precio_actual: parseFloat((formData.get("precio_actual") as string) || "0"),
      stock_actual: parseInt((formData.get("stock_actual") as string) || "0", 10),
      unidad_medida_id: unidadRaw ? parseInt(unidadRaw, 10) : null,
    };

    onSubmit(payload);
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800">
            {initialData ? "Editar Ingrediente" : "Nuevo Ingrediente"}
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
              placeholder="Ej: Harina 000"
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
              placeholder="Descripcion del ingrediente"
              rows={2}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Precio
              </label>
              <input
                name="precio_actual"
                type="number"
                defaultValue={initialData?.precio_actual ?? 0}
                step="0.01"
                min="0"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Stock
              </label>
              <input
                name="stock_actual"
                type="number"
                defaultValue={initialData?.stock_actual ?? 0}
                min="0"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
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

          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input
              type="checkbox"
              name="es_alergeno"
              defaultChecked={initialData?.es_alergeno ?? false}
              className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
            />
            <span className="text-gray-700">Es Alergeno</span>
          </label>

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
              {initialData ? "Guardar Cambios" : "Crear Ingrediente"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default IngredienteModal;
