import type { FormEvent } from "react";
import type { UnidadMedidaRead, UnidadMedidaCreate, UnidadMedidaUpdate, UnidadMedidaTipo } from "../types/UnidadMedida";

interface UnidadMedidaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: UnidadMedidaCreate | UnidadMedidaUpdate) => void;
  initialData: UnidadMedidaRead | null;
}

const TIPOS: UnidadMedidaTipo[] = ["masa", "volumen", "unidad", "area"];

function UnidadMedidaModal({ isOpen, onClose, onSubmit, initialData }: UnidadMedidaModalProps) {
  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const formData = new FormData(form);

    const payload: UnidadMedidaCreate | UnidadMedidaUpdate = {
      nombre: (formData.get("nombre") as string).trim(),
      simbolo: (formData.get("simbolo") as string).trim(),
      tipo: formData.get("tipo") as UnidadMedidaTipo,
    };

    onSubmit(payload);
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800">
            {initialData ? "Editar Unidad de Medida" : "Nueva Unidad de Medida"}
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
              placeholder="Ej: Kilogramo"
              maxLength={50}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Simbolo <span className="text-red-500">*</span>
            </label>
            <input
              name="simbolo"
              type="text"
              defaultValue={initialData?.simbolo || ""}
              placeholder="Ej: kg"
              maxLength={10}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tipo <span className="text-red-500">*</span>
            </label>
            <select
              name="tipo"
              defaultValue={initialData?.tipo || "unidad"}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
              required
            >
              {TIPOS.map((tipo) => (
                <option key={tipo} value={tipo}>
                  {tipo.charAt(0).toUpperCase() + tipo.slice(1)}
                </option>
              ))}
            </select>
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
              {initialData ? "Guardar Cambios" : "Crear Unidad"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UnidadMedidaModal;
