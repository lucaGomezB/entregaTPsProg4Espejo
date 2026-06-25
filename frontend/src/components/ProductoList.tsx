import { flexRender, type Table } from "@tanstack/react-table";
import type { ProductoRead } from "../types/Producto";

interface ProductoListProps {
  table: Table<ProductoRead>;
  isLoading: boolean;
  totalItems: number;
}

function ProductoList({ table, isLoading, totalItems }: ProductoListProps) {
  if (isLoading) {
    return (
      <div className="text-center py-16 text-gray-400">Cargando productos...</div>
    );
  }

  if (totalItems === 0) {
    return (
      <div className="text-center py-16 text-gray-400 bg-white rounded-lg border">
        No hay productos registrados.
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

export default ProductoList;
