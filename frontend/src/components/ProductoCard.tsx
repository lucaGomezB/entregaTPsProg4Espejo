import type { Producto } from "../types/Producto";
import type { Categoria } from "../types/Categoria";

interface ProductoCardProps {
  producto: Producto;
  categorias: Categoria[];
  onEdit: (producto: Producto) => void;
  onDelete: (id: number) => void;
}

function ProductoCard({ producto, categorias, onEdit, onDelete }: ProductoCardProps) {
  return (
    <div className="bg-white rounded-lg shadow p-4 border border-gray-200 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-medium text-gray-900">{producto.nombre}</h3>
          <span className="inline-block bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-1 rounded mt-1">
            {producto.categoria}
          </span>
        </div>
        <span
          className={`text-xs font-medium px-2 py-1 rounded ${
            producto.activo
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {producto.activo ? "Activo" : "Inactivo"}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 text-sm text-gray-600">
        <div>
          <span className="font-medium">Precio:</span> ${producto.precio.toFixed(2)}
        </div>
        <div>
          <span className="font-medium">Stock:</span> {producto.stock}
        </div>
        <div>
          <span className="font-medium">Stock min:</span> {producto.stock_minimo}
        </div>
        {producto.stock < producto.stock_minimo && (
          <div className="text-red-600 font-semibold">Bajo stock</div>
        )}
      </div>

      {categorias.length > 0 && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <span className="text-xs font-medium text-gray-500">Categorias asignadas:</span>
          <div className="flex flex-wrap gap-1 mt-1">
            {categorias.map((cat) => (
              <span
                key={cat.id}
                className="inline-block bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded"
              >
                {cat.codigo}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-2 mt-4 pt-3 border-t border-gray-100">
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
