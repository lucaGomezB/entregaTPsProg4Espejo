import { useState, useMemo } from "react";
import {
  useCategorias,
  useCategoriasTree,
  useCreateCategoria,
  useUpdateCategoria,
  useDeleteCategoria,
} from "../hooks/useCategorias";
import CategoriaList from "../components/CategoriaList";
import CategoriaModal from "../components/CategoriaModal";
import type { CategoriaRead } from "../types/Categoria";
import {
  useReactTable,
  getCoreRowModel,
  createColumnHelper,
} from "@tanstack/react-table";

const columnHelper = createColumnHelper<CategoriaRead>();

function CategoriesPage() {
  const { data: catData, isLoading } = useCategorias();
  const { data: treeData = [] } = useCategoriasTree();
  const createMutation = useCreateCategoria();
  const updateMutation = useUpdateCategoria();
  const deleteMutation = useDeleteCategoria();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState<CategoriaRead | null>(null);
  const [error, setError] = useState<string | null>(null);

  const categorias = catData?.items ?? [];

  const columns = useMemo(
    () => [
      columnHelper.accessor("id", { header: "ID", size: 60 }),
      columnHelper.accessor("nombre", { header: "Nombre" }),
      columnHelper.accessor("descripcion", {
        header: "Descripcion",
        cell: (info) => info.getValue() || "-",
      }),
      columnHelper.accessor("parent_id", {
        header: "Padre",
        cell: (info) => (info.getValue() ? `ID ${info.getValue()}` : "Raiz"),
      }),
      columnHelper.accessor("orden_display", { header: "Orden", size: 80 }),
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
    data: categorias,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const handleSubmit = (data: {
    nombre: string;
    descripcion: string | null;
    parent_id: number | null;
    orden_display: number;
  }) => {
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
          <h2 className="text-2xl font-bold text-gray-800">Categorias</h2>
          <p className="text-sm text-gray-500 mt-0.5">{categorias.length} registros</p>
        </div>
        <button
          onClick={openCreate}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer shadow-sm"
        >
          + Nueva Categoria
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

      <CategoriaList table={table} isLoading={isLoading} totalItems={categorias.length} />

      <CategoriaModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditing(null);
        }}
        onSubmit={handleSubmit}
        initialData={editing}
        categorias={treeData}
      />
    </div>
  );
}

export default CategoriesPage;
