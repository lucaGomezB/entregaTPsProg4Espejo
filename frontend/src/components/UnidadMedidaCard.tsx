import type { UnidadMedidaRead } from "../types/UnidadMedida";

interface UnidadMedidaCardProps {
  unidad: UnidadMedidaRead;
  onEdit: (unidad: UnidadMedidaRead) => void;
  onDelete: (id: number) => void;
}

const TIPO_LABELS: Record<string, string> = {
  masa: "Masa",
  volumen: "Volumen",
  unidad: "Unidad",
  area: "Area",
} as const;

function UnidadMedidaCard({ unidad, onEdit, onDelete }: UnidadMedidaCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow p-5">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-gray-900 truncate">
            {unidad.nombre}
          </h3>
          <span className="text-2xl font-light text-indigo-600 mt-1 block">
            {unidad.simbolo}
          </span>
        </div>
        <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2 py-1 rounded">
          {TIPO_LABELS[unidad.tipo] || unidad.tipo}
        </span>
      </div>

      <div className="flex gap-2 pt-3 border-t border-gray-100">
        <button
          onClick={() => onEdit(unidad)}
          className="flex-1 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 py-1.5 rounded transition-colors cursor-pointer"
        >
          Editar
        </button>
        <button
          onClick={() => onDelete(unidad.id)}
          className="flex-1 text-sm bg-red-50 hover:bg-red-100 text-red-600 py-1.5 rounded transition-colors cursor-pointer"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}

export default UnidadMedidaCard;
