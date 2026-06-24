import ProductoCard from "./ProductoCard";
import type { ProductoRead } from "../types/Producto";

interface ProductoListProps {
  productos: ProductoRead[];
  onEdit: (producto: ProductoRead) => void;
  onDelete: (id: number) => void;
}

function ProductoList({ productos, onEdit, onDelete }: ProductoListProps) {
  if (productos.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400 bg-white rounded-lg border border-gray-200">
        No hay productos registrados.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {productos.map((producto) => (
        <ProductoCard
          key={producto.id}
          producto={producto}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default ProductoList;
