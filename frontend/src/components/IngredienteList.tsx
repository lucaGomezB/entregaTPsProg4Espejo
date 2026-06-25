import { flexRender, type Table } from "@tanstack/react-table";
import type { IngredienteRead } from "../types/Ingrediente";

interface IngredienteListProps {
  table: Table<IngredienteRead>;
  isLoading: boolean;
  totalItems: number;
}

function IngredienteList({ table, isLoading, totalItems }: IngredienteListProps) {
  if (isLoading) {
    return (
      <div className="text-center py-16 text-gray-400">Cargando ingredientes...</div>
    );
  }

  if (totalItems === 0) {
    return (
      <div className="text-center py-16 text-gray-400 bg-white rounded-lg border">
        No hay ingredientes registrados.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id}>
                {hg.headers.map((h) => (
                  <th
                    key={h.id}
                    className="text-left px-4 py-3 font-medium text-gray-600"
                    style={{ width: h.getSize() !== 150 ? h.getSize() : undefined }}
                  >
                    {flexRender(h.column.columnDef.header, h.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-gray-100">
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-4 py-3 text-gray-700">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default IngredienteList;
