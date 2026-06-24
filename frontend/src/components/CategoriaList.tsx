import CategoriaCard from "./CategoriaCard";
import type { Categoria } from "../types/Categoria";

interface CategoriaListProps {
  categorias: Categoria[];
  onEdit: (categoria: Categoria) => void;
  onDelete: (id: number) => void;
}

function CategoriaList({ categorias, onEdit, onDelete }: CategoriaListProps) {
  if (categorias.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        No hay categorias. Crea la primera usando el boton "Nueva Categoria".
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {categorias.map((categoria) => (
        <CategoriaCard
          key={categoria.id}
          categoria={categoria}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default CategoriaList;
