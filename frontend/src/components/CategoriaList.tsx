import CategoriaCard from "./CategoriaCard";
import type { CategoriaRead } from "../types/Categoria";

interface CategoriaListProps {
  categorias: CategoriaRead[];
  onEdit: (categoria: CategoriaRead) => void;
  onDelete: (id: number) => void;
}

function CategoriaList({ categorias, onEdit, onDelete }: CategoriaListProps) {
  if (categorias.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400 bg-white rounded-lg border border-gray-200">
        No hay categorias registradas.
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
