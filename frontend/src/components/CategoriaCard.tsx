import type { CategoriaRead } from "../types/Categoria";

interface CategoriaCardProps {
  categoria: CategoriaRead;
  onEdit: (categoria: CategoriaRead) => void;
  onDelete: (id: number) => void;
}

function CategoriaCard({ categoria, onEdit, onDelete }: CategoriaCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow p-5">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-gray-900 truncate">
            {categoria.nombre}
          </h3>
          {categoria.parent_id && (
            <span className="text-xs text-gray-400 mt-0.5 block">
              Subcategoria
            </span>
          )}
        </div>
        <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded font-mono">
          ID {categoria.id}
        </span>
      </div>

      {categoria.descripcion && (
        <p className="text-sm text-gray-500 mb-3 line-clamp-2">
          {categoria.descripcion}
        </p>
      )}

      <div className="flex flex-wrap gap-2 text-xs text-gray-400 mb-4">
        <span>Orden: {categoria.orden_display}</span>
        {categoria.imagen_url.length > 0 && (
          <span>{categoria.imagen_url.length} imagen(es)</span>
        )}
      </div>

      <div className="flex gap-2 pt-3 border-t border-gray-100">
        <button
          onClick={() => onEdit(categoria)}
          className="flex-1 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 py-1.5 rounded transition-colors cursor-pointer"
        >
          Editar
        </button>
        <button
          onClick={() => onDelete(categoria.id)}
          className="flex-1 text-sm bg-red-50 hover:bg-red-100 text-red-600 py-1.5 rounded transition-colors cursor-pointer"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}

export default CategoriaCard;
