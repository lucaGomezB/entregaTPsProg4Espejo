import type { Categoria } from "../types/Categoria";

interface CategoriaCardProps {
  categoria: Categoria;
  onEdit: (categoria: Categoria) => void;
  onDelete: (id: number) => void;
}

function CategoriaCard({ categoria, onEdit, onDelete }: CategoriaCardProps) {
  return (
    <div className="bg-white rounded-lg shadow p-4 border border-gray-200 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded mb-2">
            {categoria.codigo}
          </span>
          <h3 className="text-lg font-medium text-gray-900">{categoria.descripcion}</h3>
        </div>
        <span
          className={`text-xs font-medium px-2 py-1 rounded ${
            categoria.activo
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {categoria.activo ? "Activo" : "Inactivo"}
        </span>
      </div>
      <div className="flex gap-2 mt-4 pt-3 border-t border-gray-100">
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
