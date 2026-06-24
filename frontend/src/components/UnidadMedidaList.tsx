import UnidadMedidaCard from "./UnidadMedidaCard";
import type { UnidadMedidaRead } from "../types/UnidadMedida";

interface UnidadMedidaListProps {
  unidades: UnidadMedidaRead[];
  onEdit: (unidad: UnidadMedidaRead) => void;
  onDelete: (id: number) => void;
}

function UnidadMedidaList({ unidades, onEdit, onDelete }: UnidadMedidaListProps) {
  if (unidades.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400 bg-white rounded-lg border border-gray-200">
        No hay unidades de medida registradas.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {unidades.map((unidad) => (
        <UnidadMedidaCard
          key={unidad.id}
          unidad={unidad}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default UnidadMedidaList;
