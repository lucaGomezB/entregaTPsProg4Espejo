import { useState, useMemo } from "react";
import {
  useIngredientes,
  useCreateIngrediente,
  useUpdateIngrediente,
  useDeleteIngrediente,
} from "../hooks/useIngredientes";
import { useUnidadesMedida } from "../hooks/useUnidadesMedida";
import IngredienteList from "../components/IngredienteList";
import IngredienteModal from "../components/IngredienteModal";
import type { IngredienteRead } from "../types/Ingrediente";
import {
  useReactTable,
  getCoreRowModel,
  createColumnHelper,
} from "@tanstack/react-table";

const columnHelper = createColumnHelper<IngredienteRead>();

function IngredientsPage() {
  const { data: ingData, isLoading } = useIngredientes();
  const { data: unidadesData = [] } = useUnidadesMedida();
  const createMutation = useCreateIngrediente();
  const updateMutation = useUpdateIngrediente();
  const deleteMutation = useDeleteIngrediente();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState<IngredienteRead | null>(null);
  const [error, setError] = useState<string | null>(null);

  const ingredientes = ingData?.items ?? [];

  const columns = useMemo(
    () => [
      columnHelper.accessor("id", { header: "ID", size: 60 }),
      columnHelper.accessor("nombre", { header: "Nombre" }),
      columnHelper.accessor("precio_actual", {
        header: "Precio",
        cell: (info) => `$${Number(info.getValue()).toFixed(2)}`,
      }),
      columnHelper.accessor("stock_actual", { header: "Stock", size: 80 }),
      columnHelper.accessor("es_alergeno", {
        header: "Alergeno",
        cell: (info) => (info.getValue() ? "Si" : "No"),
      }),
      columnHelper.display({
        id: "acciones",
        header: "Acciones",
        cell: ({ row }) => (
          <div className="flex gap-2">
            <button
              onClick={() => {
                setEditing(row.original);
                setIsModalOpen(true);
              }}
              className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 py-1 px-3 rounded"
            >
              Editar
            </button>
            <button
              onClick={() => {
                if (confirm("Eliminar?")) deleteMutation.mutate(row.original.id);
              }}
              className="text-sm bg-red-50 hover:bg-red-100 text-red-600 py-1 px-3 rounded"
            >
              Eliminar
            </button>
          </div>
        ),
      }),
    ],
    [deleteMutation],
  );

  const table = useReactTable({
    data: ingredientes,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const handleSubmit = (data: Record<string, unknown>) => {
    setError(null);
    if (editing) {
      updateMutation.mutate(
        { id: editing.id, data },
        {
          onSuccess: () => {
            setIsModalOpen(false);
            setEditing(null);
          },
          onError: (err) => setError(err.message),
        },
      );
    } else {
      createMutation.mutate(data, {
        onSuccess: () => {
          setIsModalOpen(false);
          setEditing(null);
        },
        onError: (err) => setError(err.message),
      });
    }
  };

  const openCreate = () => {
    setEditing(null);
    setIsModalOpen(true);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Ingredientes</h2>
          <p className="text-sm text-gray-500 mt-0.5">{ingredientes.length} registros</p>
        </div>
        <button
          onClick={openCreate}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer shadow-sm"
        >
          + Nuevo Ingrediente
        </button>
      </div>

      {error && (
        <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm flex justify-between">
          <span>{error}</span>
          <button onClick={() => setError(null)} className="text-red-500 font-bold">
            &times;
          </button>
        </div>
      )}

      <IngredienteList table={table} isLoading={isLoading} totalItems={ingredientes.length} />

      <IngredienteModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditing(null);
        }}
        onSubmit={handleSubmit}
        initialData={editing}
        unidadesMedida={unidadesData}
      />
    </div>
  );
}

export default IngredientsPage;
