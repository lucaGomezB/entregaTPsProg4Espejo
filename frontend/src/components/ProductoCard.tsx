import type { ProductoRead } from "../types/Producto";

interface ProductoCardProps {
  producto: ProductoRead;
  onEdit: (producto: ProductoRead) => void;
  onDelete: (id: number) => void;
}

function ProductoCard({ producto, onEdit, onDelete }: ProductoCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow p-5">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-gray-900 truncate">
            {producto.nombre}
          </h3>
          {producto.unidad_medida_simbolo && (
            <span className="text-xs text-gray-400 mt-0.5 block">
              Unidad: {producto.unidad_medida_simbolo}
            </span>
          )}
        </div>
        <div className="flex flex-col items-end gap-1">
          {producto.disponible ? (
            <span className="text-xs font-medium bg-green-100 text-green-700 px-2 py-0.5 rounded">
              Disponible
            </span>
          ) : (
            <span className="text-xs font-medium bg-red-100 text-red-700 px-2 py-0.5 rounded">
              No disponible
            </span>
          )}
          {producto.es_insumo && (
            <span className="text-xs font-medium bg-amber-100 text-amber-700 px-2 py-0.5 rounded">
              Insumo
            </span>
          )}
        </div>
      </div>

      {producto.descripcion && (
        <p className="text-sm text-gray-500 mb-3 line-clamp-2">
          {producto.descripcion}
        </p>
      )}

      <div className="grid grid-cols-2 gap-2 text-sm mb-3">
        <div>
          <span className="text-gray-400 text-xs">Precio Base</span>
          <p className="font-medium text-gray-700">
            ${Number(producto.precio_base).toFixed(2)}
          </p>
        </div>
        <div>
          <span className="text-gray-400 text-xs">Precio Actual</span>
          <p className="font-medium text-gray-700">
            ${Number(producto.precio_actual).toFixed(2)}
          </p>
        </div>
        <div>
          <span className="text-gray-400 text-xs">Stock</span>
          <p className="font-medium text-gray-700">{producto.stock_cantidad}</p>
        </div>
        <div>
          <span className="text-gray-400 text-xs">Tiempo Prep</span>
          <p className="font-medium text-gray-700">{producto.tiempo_prep_min} min</p>
        </div>
      </div>

      {producto.tiene_ingredientes && (
        <div className="mb-3">
          <span className="text-xs text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
            Tiene ingredientes
          </span>
        </div>
      )}

      <div className="flex gap-2 pt-3 border-t border-gray-100">
        <button
          onClick={() => onEdit(producto)}
          className="flex-1 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 py-1.5 rounded transition-colors cursor-pointer"
        >
          Editar
        </button>
        <button
          onClick={() => onDelete(producto.id)}
          className="flex-1 text-sm bg-red-50 hover:bg-red-100 text-red-600 py-1.5 rounded transition-colors cursor-pointer"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}

export default ProductoCard;
