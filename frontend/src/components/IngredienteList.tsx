import IngredienteCard from "./IngredienteCard";
import type { IngredienteRead } from "../types/Ingrediente";

interface IngredienteListProps {
  ingredientes: IngredienteRead[];
  onEdit: (ingrediente: IngredienteRead) => void;
  onDelete: (id: number) => void;
}

function IngredienteList({ ingredientes, onEdit, onDelete }: IngredienteListProps) {
  if (ingredientes.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400 bg-white rounded-lg border border-gray-200">
        No hay ingredientes registrados.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {ingredientes.map((ingrediente) => (
        <IngredienteCard
          key={ingrediente.id}
          ingrediente={ingrediente}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default IngredienteList;
