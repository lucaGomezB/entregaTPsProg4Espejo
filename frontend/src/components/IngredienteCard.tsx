import type { IngredienteRead } from "../types/Ingrediente";

interface IngredienteCardProps {
  ingrediente: IngredienteRead;
  onEdit: (ingrediente: IngredienteRead) => void;
  onDelete: (id: number) => void;
}

function IngredienteCard({ ingrediente, onEdit, onDelete }: IngredienteCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow p-5">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-gray-900 truncate">
            {ingrediente.nombre}
          </h3>
          {ingrediente.unidad_medida_simbolo && (
            <span className="text-xs text-gray-400 mt-0.5 block">
              Unidad: {ingrediente.unidad_medida_simbolo}
            </span>
          )}
        </div>
        {ingrediente.es_alergeno && (
          <span className="text-xs font-medium bg-red-100 text-red-700 px-2 py-0.5 rounded whitespace-nowrap ml-2">
            Alergeno
          </span>
        )}
      </div>

      {ingrediente.descripcion && (
        <p className="text-sm text-gray-500 mb-3 line-clamp-2">
          {ingrediente.descripcion}
        </p>
      )}

      <div className="grid grid-cols-2 gap-2 text-sm mb-3">
        <div>
          <span className="text-gray-400 text-xs">Precio</span>
          <p className="font-medium text-gray-700">
            ${Number(ingrediente.precio_actual).toFixed(2)}
          </p>
        </div>
        <div>
          <span className="text-gray-400 text-xs">Stock</span>
          <p className="font-medium text-gray-700">{ingrediente.stock_actual}</p>
        </div>
      </div>

      <div className="flex gap-2 pt-3 border-t border-gray-100">
        <button
          onClick={() => onEdit(ingrediente)}
          className="flex-1 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 py-1.5 rounded transition-colors cursor-pointer"
        >
          Editar
        </button>
        <button
          onClick={() => onDelete(ingrediente.id)}
          className="flex-1 text-sm bg-red-50 hover:bg-red-100 text-red-600 py-1.5 rounded transition-colors cursor-pointer"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}

export default IngredienteCard;
