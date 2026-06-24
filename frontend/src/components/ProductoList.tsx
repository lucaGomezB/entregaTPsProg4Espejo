import ProductoCard from "./ProductoCard";
import type { Producto } from "../types/Producto";
import type { Categoria } from "../types/Categoria";

interface ProductoListProps {
  productos: Producto[];
  categoriasPorProducto: Record<number, Categoria[]>;
  onEdit: (producto: Producto) => void;
  onDelete: (id: number) => void;
}

function ProductoList({ productos, categoriasPorProducto, onEdit, onDelete }: ProductoListProps) {
  if (productos.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        No hay productos. Crea el primero usando el boton "Nuevo Producto".
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {productos.map((producto) => (
        <ProductoCard
          key={producto.id}
          producto={producto}
          categorias={categoriasPorProducto[producto.id] || []}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default ProductoList;
